#!/usr/bin/env python3
"""
Generate every image of the site with the Gemini API, then cut, check and install it.

Reads an art plan (art.json), and for each asset:
  1. builds the full prompt (asset prompt + style anchor + background rule + negative prompt),
  2. generates it with a Gemini image model (or Imagen), using the first "style_master" image as a
     style reference for all the others so the whole set looks like one illustrator made it,
  3. checks the result (flat chroma backdrop present? layer bottom filled?) and regenerates if not,
  4. removes the backdrop (tools/remove_bg.py), writes PNG + WebP to public/assets/<out>/,
  5. registers the files in public/assets/manifest.json so the site swaps fallbacks for art,
  6. writes art-raw/_contact-sheet.png so the result can be reviewed at a glance.

It is resumable: images already in art-raw/ are not regenerated unless --force (or --only ... --force).

API key: a Google AI Studio key (https://aistudio.google.com/apikey) in the environment variable
GEMINI_API_KEY (or GOOGLE_API_KEY), or in a .env file in the project / home folder.

Usage:
  python3 tools/generate_images.py art.json                  # generate what is missing, process, install
  python3 tools/generate_images.py art.json --dry-run        # print the final prompts, call nothing
  python3 tools/generate_images.py art.json --only sky,cloud-2 --force   # redo specific images
  python3 tools/generate_images.py art.json --process-only   # re-cut existing raw images
  python3 tools/generate_images.py --list-models             # image models this key can use
  python3 tools/generate_images.py art.json --mock           # offline: placeholder images, tests the pipeline

Requirements: pip install pillow numpy   (HTTP uses only the standard library)
"""
import argparse
import base64
import io
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
from remove_bg import KNOWN_KEYS, cut, save_outputs, update_manifest  # noqa: E402

API = "https://generativelanguage.googleapis.com/v1beta"
# First available wins when model is "auto". Newer / better first; edit freely.
MODEL_PREFERENCE = [
    "gemini-3-pro-image-preview",
    "gemini-3-pro-image",
    "gemini-2.5-flash-image",
    "gemini-2.5-flash-image-preview",
    "imagen-4.0-ultra-generate-001",
    "imagen-4.0-generate-001",
    "imagen-3.0-generate-002",
]
GEMINI_RATIOS = {"1:1", "2:3", "3:2", "3:4", "4:3", "4:5", "5:4", "9:16", "16:9", "21:9"}
IMAGEN_RATIOS = {"1:1", "3:4", "4:3", "9:16", "16:9"}

KIND_POST = {  # how each kind of asset is processed after generation
    "full": dict(no_key=True, no_trim=True, max_px=2560),
    "layer": dict(no_key=False, no_trim=True, max_px=2912),
    "cutout": dict(no_key=False, no_trim=False, max_px=1600),
    "texture": dict(no_key=True, no_trim=True, max_px=1024),
}


# ----------------------------------------------------------------------------- setup
def load_env_key():
    for name in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        if os.environ.get(name):
            return os.environ[name].strip()
    for env_file in (Path.cwd() / ".env", Path.cwd().parent / ".env", Path.home() / ".env"):
        if env_file.is_file():
            for line in env_file.read_text().splitlines():
                line = line.strip()
                for name in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
                    if line.startswith(name + "="):
                        return line.split("=", 1)[1].strip().strip('"').strip("'")
    return None


NO_KEY_HELP = """
No Gemini API key found.

  1. Open https://aistudio.google.com/apikey (sign in with your Google account) → "Create API key".
  2. Save it once, so every future project can use it:
       macOS / Linux:  echo 'export GEMINI_API_KEY="YOUR_KEY"' >> ~/.zshrc   (or ~/.bashrc), then open a new terminal
       Windows:        setx GEMINI_API_KEY "YOUR_KEY"   then open a new terminal
     or put  GEMINI_API_KEY=YOUR_KEY  in a .env file in the project (never commit it).

Run with --mock to test the whole pipeline without a key.
"""


def http_json(method, url, key, body=None, timeout=180):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers={
        "Content-Type": "application/json", "x-goog-api-key": key})
    with urllib.request.urlopen(req, timeout=timeout) as res:
        return json.loads(res.read().decode())


def list_image_models(key):
    models, token = [], None
    while True:
        url = f"{API}/models?pageSize=1000" + (f"&pageToken={token}" if token else "")
        res = http_json("GET", url, key)
        for m in res.get("models", []):
            name = m["name"].split("/", 1)[-1]
            methods = m.get("supportedGenerationMethods", [])
            if ("imagen" in name and "predict" in methods) or ("image" in name and "generateContent" in methods):
                models.append(name)
        token = res.get("nextPageToken")
        if not token:
            return models


def pick_model(key, wanted):
    if wanted and wanted != "auto":
        return wanted
    available = list_image_models(key)
    for name in MODEL_PREFERENCE:
        if name in available:
            return name
    if available:
        return available[0]
    sys.exit("This API key has no image-generation model available. Check the key / billing in Google AI Studio.")


# ----------------------------------------------------------------------------- prompts
def background_rule(asset, plan):
    kind = asset.get("kind", "cutout")
    key_name = asset.get("key", plan.get("key", "purple"))
    hex_ = plan.get("chroma", {}).get(key_name) or "#%02X%02X%02X" % KNOWN_KEYS[key_name]
    flat = (f"a perfectly flat, solid, uniform pure {key_name} background ({hex_}), no gradient, no vignette, "
            f"no texture, no glow or light bleeding into the background, no cast shadow on the background, "
            f"no reflections of the background colour on the subject")
    if kind == "cutout":
        return (f"Isolated single subject centered on {flat}, at least 10% empty margin on all sides, "
                f"the subject does not touch the edges, nothing else in the frame.")
    if kind == "layer":
        cover = asset.get("covers", "the lower 40%")
        return (f"The subject spans the full width of the image, continues past the left and right edges, occupies "
                f"{cover} of the frame and its bottom edge is completely filled to the bottom of the image. "
                f"Everything above the subject's top silhouette is {flat}. No sky, no clouds, no sun.")
    if kind == "texture":
        return "Seamless tileable texture, top-down, flat even lighting, no perspective, no objects."
    return "Full-bleed scene that fills the entire frame, nothing important near the edges."


def full_prompt(asset, plan):
    parts = [asset["prompt"].strip()]
    if asset.get("kind", "cutout") != "texture" and plan.get("style_anchor"):
        parts.append(plan["style_anchor"].strip())
    parts.append(background_rule(asset, plan))
    parts.append(f"Aspect ratio {asset.get('aspect', '1:1')}, very high resolution.")
    parts.append(plan.get("negative", "No text, no letters, no logos, no watermark, no signature, no frame, no border."))
    return " ".join(parts)


# ----------------------------------------------------------------------------- generation
def gen_gemini(key, model, prompt, aspect, reference, image_size):
    parts = [{"text": prompt}]
    if reference is not None:
        buf = io.BytesIO()
        ref = reference.convert("RGB")
        ref.thumbnail((1024, 1024))
        ref.save(buf, "JPEG", quality=88)
        parts = [
            {"text": "STYLE REFERENCE: match the exact art style, rendering, line quality, lighting and palette of "
                     "this image. Do NOT copy its content or composition."},
            {"inline_data": {"mime_type": "image/jpeg", "data": base64.b64encode(buf.getvalue()).decode()}},
            {"text": prompt},
        ]
    config = {"responseModalities": ["TEXT", "IMAGE"]}
    image_config = {}
    if aspect in GEMINI_RATIOS:
        image_config["aspectRatio"] = aspect
    if image_size:
        image_config["imageSize"] = image_size
    if image_config:
        config["imageConfig"] = image_config
    body = {"contents": [{"role": "user", "parts": parts}], "generationConfig": config}
    try:
        res = http_json("POST", f"{API}/models/{model}:generateContent", key, body)
    except urllib.error.HTTPError as e:
        if e.code == 400 and "imageSize" in image_config:  # model does not support sizes → retry without
            config["imageConfig"].pop("imageSize")
            res = http_json("POST", f"{API}/models/{model}:generateContent", key, body)
        else:
            raise
    for cand in res.get("candidates", []):
        for part in cand.get("content", {}).get("parts", []):
            blob = part.get("inlineData") or part.get("inline_data")
            if blob and blob.get("data"):
                return Image.open(io.BytesIO(base64.b64decode(blob["data"]))).convert("RGB")
    reason = res.get("promptFeedback") or [c.get("finishReason") for c in res.get("candidates", [])]
    raise RuntimeError(f"no image in response ({reason})")


def gen_imagen(key, model, prompt, aspect):
    params = {"sampleCount": 1}
    if aspect in IMAGEN_RATIOS:
        params["aspectRatio"] = aspect
    res = http_json("POST", f"{API}/models/{model}:predict", key, {"instances": [{"prompt": prompt}], "parameters": params})
    preds = res.get("predictions") or []
    if not preds or not preds[0].get("bytesBase64Encoded"):
        raise RuntimeError(f"no image in response ({res})")
    return Image.open(io.BytesIO(base64.b64decode(preds[0]["bytesBase64Encoded"]))).convert("RGB")


def gen_mock(asset, plan):
    """Offline placeholder: a simple shape on the right backdrop, so the whole pipeline can be tested."""
    w, h = {"16:9": (1600, 900), "21:9": (2100, 900), "2:3": (800, 1200), "3:2": (1200, 800), "1.91:1": (1200, 630)}.get(asset.get("aspect", "1:1"), (1000, 1000))
    kind = asset.get("kind", "cutout")
    key_rgb = KNOWN_KEYS[asset.get("key", plan.get("key", "purple"))]
    rng = np.random.default_rng(sum(map(ord, asset["id"])))
    palette = [(245, 165, 36), (232, 88, 44), (62, 91, 76), (211, 154, 134), (142, 93, 99), (251, 241, 220)]
    color = palette[int(rng.integers(0, len(palette)))]
    img = Image.new("RGB", (w, h), key_rgb if kind in ("cutout", "layer") else (250, 200, 150))
    d = ImageDraw.Draw(img)
    if kind == "layer":
        pts = [(0, h)] + [(x, int(h * (0.55 + 0.15 * rng.random()))) for x in range(0, w + 1, w // 8)] + [(w, h)]
        d.polygon(pts, fill=color)
    elif kind == "cutout":
        d.ellipse((w * .2, h * .2, w * .8, h * .8), fill=color)
    else:
        for y in range(h):
            d.line((0, y, w, y), fill=(int(140 + 100 * y / h), int(190 - 40 * y / h), int(230 - 120 * y / h)))
    return img


# ----------------------------------------------------------------------------- checks
def check(img, asset, plan):
    """Return a list of problems that justify regenerating."""
    kind = asset.get("kind", "cutout")
    if kind not in ("cutout", "layer"):
        return []
    rgb = np.asarray(img.convert("RGB"), dtype=np.float32)
    key_rgb = np.array(KNOWN_KEYS[asset.get("key", plan.get("key", "purple"))], dtype=np.float32)
    h, w, _ = rgb.shape
    s = max(4, min(h, w) // 25)
    patches = {"top-left": rgb[:s, :s], "top-right": rgb[:s, -s:]}
    if kind == "cutout":
        patches.update({"bottom-left": rgb[-s:, :s], "bottom-right": rgb[-s:, -s:]})
    problems = []
    for name, p in patches.items():
        med = np.median(p.reshape(-1, 3), axis=0)
        if np.linalg.norm(med - key_rgb) > 110:
            problems.append(f"{name} corner is not the chroma colour")
        elif p.reshape(-1, 3).std(axis=0).mean() > 25:
            problems.append(f"{name} backdrop is not flat")
    # does the subject survive keying? (subject too close to the chroma colour → it vanishes)
    small = img.convert("RGB").copy()
    small.thumbnail((400, 400))
    keyed, _ = cut(small, key="auto", no_trim=True, max_px=0)
    opaque = (np.asarray(keyed)[..., 3] > 200).mean()
    if opaque < (0.08 if kind == "layer" else 0.03):
        other = "green" if asset.get("key", plan.get("key", "purple")) == "purple" else "purple"
        problems.append(f"the subject almost disappears when the backdrop is removed — set \"key\": \"{other}\" for this asset")
    if kind == "layer":
        bottom = rgb[-s:].reshape(-1, 3)
        if (np.linalg.norm(bottom - key_rgb, axis=1) < 110).mean() > 0.05:
            problems.append("layer bottom edge is not filled")
    return problems


def contact_sheet(paths, dest):
    thumbs = []
    for p in paths:
        im = Image.open(p).convert("RGBA")
        im.thumbnail((360, 260))
        cell = Image.new("RGBA", (380, 300), (255, 255, 255, 255))
        # checkerboard behind transparent art shows bad edges immediately
        for y in range(0, 280, 14):
            for x in range(0, 380, 14):
                if (x // 14 + y // 14) % 2:
                    cell.paste((225, 225, 225, 255), (x, y, x + 14, y + 14))
        cell.alpha_composite(im, ((380 - im.width) // 2, (280 - im.height) // 2))
        ImageDraw.Draw(cell).text((8, 282), Path(p).parent.name + "/" + Path(p).name, fill=(20, 20, 20, 255))
        thumbs.append(cell)
    if not thumbs:
        return
    cols = 4
    rows = (len(thumbs) + cols - 1) // cols
    sheet = Image.new("RGBA", (cols * 380, rows * 300), (255, 255, 255, 255))
    for i, t in enumerate(thumbs):
        sheet.paste(t, ((i % cols) * 380, (i // cols) * 300))
    sheet.convert("RGB").save(dest)


# ----------------------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("plan", nargs="?", help="art.json")
    ap.add_argument("--model", help="model id or 'auto' (default: plan.model or auto)")
    ap.add_argument("--only", help="comma-separated asset ids")
    ap.add_argument("--force", action="store_true", help="regenerate even if the raw image exists")
    ap.add_argument("--retries", type=int, default=2, help="regenerations when a check fails (default 2)")
    ap.add_argument("--dry-run", action="store_true", help="print the prompts and exit")
    ap.add_argument("--process-only", action="store_true", help="skip generation, re-cut existing raw images")
    ap.add_argument("--mock", action="store_true", help="offline placeholder images (no key, no cost)")
    ap.add_argument("--list-models", action="store_true", help="list image models available to the key")
    ap.add_argument("--raw", default="art-raw", help="folder for raw generations (default art-raw)")
    ap.add_argument("--assets", default="public/assets", help="site assets folder (default public/assets)")
    args = ap.parse_args()

    key = load_env_key()
    if args.list_models:
        if not key:
            sys.exit(NO_KEY_HELP)
        print("\n".join(list_image_models(key)))
        return
    if not args.plan:
        ap.error("the art plan (art.json) is required")

    plan = json.loads(Path(args.plan).read_text())
    assets = plan["assets"]
    if args.only:
        wanted = {x.strip() for x in args.only.split(",")}
        unknown = wanted - {a["id"] for a in assets}
        if unknown:
            sys.exit(f"unknown asset id(s): {', '.join(sorted(unknown))}")
    else:
        wanted = None
    # style master first, so every other image can use it as a reference
    assets = sorted(assets, key=lambda a: not a.get("style_master"))

    if args.dry_run:
        for a in assets:
            if wanted is None or a["id"] in wanted:
                print(f"\n## {a['id']}  ({a.get('kind', 'cutout')}, {a.get('aspect', '1:1')}) → {a.get('out', 'props')}/{a['id']}.webp\n{full_prompt(a, plan)}")
        return

    raw_dir, assets_dir = Path(args.raw), Path(args.assets)
    raw_dir.mkdir(parents=True, exist_ok=True)
    model = None
    if not (args.mock or args.process_only):
        if not key:
            sys.exit(NO_KEY_HELP)
        model = pick_model(key, args.model or plan.get("model", "auto"))
        print(f"model: {model}")

    reference = None
    master = next((a for a in assets if a.get("style_master")), None)
    if master and (raw_dir / f"{master['id']}.png").exists():
        reference = Image.open(raw_dir / f"{master['id']}.png")

    installed, failures = [], []
    for a in assets:
        if wanted is not None and a["id"] not in wanted:
            continue
        raw_path = raw_dir / f"{a['id']}.png"
        kind = a.get("kind", "cutout")

        if not args.process_only and (args.force or not raw_path.exists()):
            prompt = full_prompt(a, plan)
            img, problems = None, []
            for attempt in range(args.retries + 1):
                extra = ""
                if problems:
                    extra = (" IMPORTANT, the previous attempt failed because: " + "; ".join(problems) +
                             ". Follow the background instructions exactly.")
                try:
                    print(f"→ {a['id']}  (attempt {attempt + 1})", flush=True)
                    if args.mock:
                        img = gen_mock(a, plan)
                    elif model.startswith("imagen"):
                        img = gen_imagen(key, model, prompt + extra, a.get("aspect", "1:1"))
                    else:
                        use_ref = reference if (reference is not None and not a.get("style_master") and kind != "texture") else None
                        img = gen_gemini(key, model, prompt + extra, a.get("aspect", "1:1"), use_ref, plan.get("image_size"))
                except urllib.error.HTTPError as e:
                    msg = e.read().decode(errors="replace")[:400]
                    if e.code in (429, 500, 503) and attempt < args.retries:
                        wait = 20 * (attempt + 1)
                        print(f"   HTTP {e.code}, waiting {wait}s…  {msg}")
                        time.sleep(wait)
                        continue
                    failures.append(f"{a['id']}: HTTP {e.code} {msg}")
                    img = None
                    break
                except Exception as e:  # network errors, blocked prompts
                    if attempt < args.retries:
                        print(f"   {e} — retrying")
                        time.sleep(5)
                        continue
                    failures.append(f"{a['id']}: {e}")
                    img = None
                    break
                problems = check(img, a, plan)
                if not problems:
                    break
                print(f"   check failed: {'; '.join(problems)}")
            if img is None:
                continue
            if problems:
                print(f"   kept the last attempt with warnings: {'; '.join(problems)}")
            img.save(raw_path)
            if a.get("style_master"):
                reference = img

        if not raw_path.exists():
            continue
        post = dict(KIND_POST.get(kind, KIND_POST["cutout"]))
        if a.get("max"):
            post["max_px"] = a["max"]
        out, _ = cut(Image.open(raw_path), key="auto", **post)  # auto = the backdrop as actually drawn
        written = save_outputs(out, assets_dir / a.get("out", "props"), a["id"])
        installed += written
        print(f"   ✓ {written[-1]}  {out.size[0]}×{out.size[1]}")

    if installed:
        update_manifest(assets_dir / "manifest.json", [p for p in installed if p.suffix == ".webp"])
        sheet = raw_dir / "_contact-sheet.png"
        contact_sheet([p for p in installed if p.suffix == ".png"], sheet)
        print(f"contact sheet: {sheet}  ← open it and check every image")
    if failures:
        print("\nFAILED:\n  " + "\n  ".join(failures))
        sys.exit(1)


if __name__ == "__main__":
    main()
