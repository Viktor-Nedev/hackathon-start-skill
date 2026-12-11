# Writing image prompts for the world

The art must look like ONE illustrator made all of it. Consistency beats individual beauty.

## 1. Structure of every prompt

```
[SUBJECT]            what it is, pose/angle, key details
[STYLE ANCHOR]       identical paragraph in every prompt of the project
[COMPOSITION]        framing, aspect ratio, where empty space must be
[BACKGROUND RULE]    chroma backdrop (cutouts) OR full-bleed scene layer
[NEGATIVE]           what must not appear
```

### Style anchor (write one per project, reuse verbatim)

Template:

> Flat-shaded 2D vector-style illustration for a premium website, clean bold shapes,
> subtle grain texture, soft painterly gradients inside shapes, warm cinematic
> golden-hour lighting from the left, limited palette of {palette names + hex},
> slightly whimsical storybook proportions, crisp edges, no outlines / thin dark outlines
> (pick one), high detail but readable at small size, consistent with a cohesive
> illustrated game world.

Pick one rendering style and keep it: *flat vector*, *gouache storybook*,
*soft 3D clay render*, *isometric low-poly*, *pixel art*, *risograph print*, *paper cut-out*.

## 2. Cutouts on a chroma background (props, characters, signs)

Always append this block (replace the color if needed):

> Isolated single object centered on a perfectly flat, solid, uniform pure purple
> background (#8000FF), no gradient, no vignette, no floor, no cast shadow on the
> background, no reflections of the background color on the object, at least 10% empty
> margin on all sides, the object does not touch the edges, nothing else in the frame.

Rules:

- **Purple `#8000FF` by default. Use green `#00FF00` if the object has purple/violet/magenta/pink**,
  or blue `#0000FF` if it has both purple and green (rare).
- Ask for "no cast shadow" — shadows are added in CSS (`filter: drop-shadow`) so they match the scene.
- Fine hair / smoke / glass / fire are hard to key. Prefer stylized, solid shapes; render fire and smoke
  in CSS/SVG instead, or generate them on **black** and use `mix-blend-mode: screen`.
- Square 1:1 for most props, 2:3 for characters/standing signs, 3:1 for banners.
- Generate at the highest resolution available; `remove_bg.py` downsizes.

## 3. Scene layers (parallax)

Each depth is a separate wide image (16:9 or 21:9, ≥ 2560 px wide).

- **Sky** — full-bleed, no chroma (gradient + sun/moon + distant haze). Nothing important near edges.
- **Far / mid / near ranges** — the shape must be cut-out-able: ask for the layer **on chroma
  background above the silhouette**, i.e. "the mountain range occupies the lower 55% of the frame,
  everything above the ridgeline is solid pure purple #8000FF". The bottom edge of the layer must be
  filled (it continues below the frame).
- **Foreground** — the closest layer (grass, rocks, tents). Lower 35–45% of the frame, chroma above.
- Make each layer **extend 15% wider than needed** horizontally — parallax shifts reveal the edges.
- Ask for *atmospheric perspective*: far layers are lighter, bluer and less detailed.

## 4. Textures and patterns

Seamless tileable textures (paper, wood, felt, fabric): "seamless tileable texture, top-down,
flat even lighting, no perspective, 1024×1024". No chroma needed.

## 5. Negative prompt (append always)

> no text, no letters, no logos, no watermark, no signature, no frame, no border,
> no photorealism, no extra objects, no duplicate objects, no blur, no depth of field

Text on signs is added in HTML/CSS — never bake text into images (it cannot be translated,
edited or read by screen readers).

## 6. Automatic generation (default)

Write the plan into `art.json` (see the template's file for the format). `tools/generate_images.py`
appends the style anchor, the background rule for the asset's `kind` and the negative prompt by itself,
so each asset `prompt` only describes the subject. It sends the `style_master` image as a style reference
with every other request — the strongest consistency tool available.

```bash
python3 tools/generate_images.py art.json            # generate + check + cut + install
python3 tools/generate_images.py art.json --only id --force
python3 tools/generate_images.py --list-models       # what this key can use
```

## 7. Manual delivery (no API key)

`python3 tools/generate_images.py art.json --dry-run` prints every final prompt. Give the user the list
(file name, ratio, where used) with each prompt in its own fenced block, and tell them to save results as
`art-raw/<id>.png` and run `python3 tools/generate_images.py art.json --process-only`.

## 8. Tool tips (manual generation)

- Midjourney: add `--ar 16:9 --style raw --s 100`; reuse a `--sref` (style reference) of the
  first approved image for the rest; use `--seed` for consistency.
- ChatGPT / GPT-Image, Ideogram, Gemini/Imagen, Flux: paste the full prompt; for consistency upload
  the first approved image as a reference ("match this exact style").
- Generate 4 variants, pick the one closest to the style anchor, then use it as the style reference.
