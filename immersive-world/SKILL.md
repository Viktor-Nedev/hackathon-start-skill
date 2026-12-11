---
name: immersive-world
description: Build award-level, illustrated "world" websites end to end — a themed, hand-illustrated scene made of layered image cutouts that the visitor scrolls through, with parallax, ambient animation, playful interactive sections and premium motion (smooth scroll, text reveals, preloader, magnetic UI, grain). Generates all custom artwork automatically with the Gemini API (style-consistent, background removed, installed into the site). Use this skill whenever the user asks for a landing page, event / hackathon / conference site, product launch page, portfolio or any website that should look "like tamudatathon.com", "like hackthehill.com", "awwwards-level", "a masterpiece", "illustrated", "immersive", "with animations and effects", or asks for image-generation prompts for website art, or brings generated images on a solid purple / green background to cut out.
---

# Immersive World — illustrated, animated websites, end to end

The goal is a site people screenshot and share. Not a template with a hero photo:
a **place**. Every reference site this skill is built from (tamudatathon.com,
hackthehill.com, awwwards Sites of the Day) shares one idea:

> **The whole site is one illustrated world with a single theme, and every UI
> element is an object that belongs in that world.**

TAMU Datathon is a Vegas casino: the nav items are poker chips, the schedule is a
cash-out voucher that "prints", challenges come from a roulette wheel, the FAQ is
dealt by a bear croupier, chandeliers sway, marquee bulbs chase.
Hack the Hill is the Ottawa hill through the seasons: sky, two hill layers, six
drifting clouds, a foreground, falling snow/leaves, and stats written on
highway signs in a highway-sign typeface.

Read `references/design-dna.md` for the full teardown before designing.

## Autopilot — the user wants a finished product with minimal effort

- **Do not ask questions you can answer yourself.** Infer theme, palette, sections and copy from the
  brief. Only ask when an essential fact is missing *and* cannot be reasonably invented
  (e.g. the event date when the user explicitly wants a real site). Otherwise invent plausible content,
  keep it easy to edit (one place in `index.html` / data arrays in modules), and list the assumptions at the end.
- **Generate the art yourself** with `tools/generate_images.py` (Gemini API). Never hand the user a prompt list
  as the main path when a key is available.
- **Review your own output**: open the contact sheet and page screenshots, fix, re-render. Only report
  done when the quality checklist passes.
- Finish with: how to run it, what was assumed, and what (if anything) the user must still provide.

## Workflow

### 1. Pick the world (theme)

From the brief, pick ONE metaphor that the content can live inside. Use `references/themes.md`
for a catalog and the "object mapping" method. Write a short **World Bible** to `docs/world-bible.md`:

- Theme in one line ("A mountain camp at golden hour that turns into a starry night as you scroll").
- Palette: 5–7 hex colors (2 darks, 2 mid, 1–2 accents, 1 paper/cream). Avoid pure #000/#fff.
- Type: 1 display face with character (themed), 1 readable body face, optional mono/label face (Fontsource).
- Object mapping table: every UI element → a world object.
- Scroll story: what changes as the user scrolls top→bottom (time of day, season, depth, altitude…).
- Ambient life list: 4–8 small looping animations.

### 2. Scaffold from the template

Copy `template/` into the project (exclude `node_modules/`, `dist/`). It is a Vite + vanilla JS site
with GSAP + ScrollTrigger + SplitText + Lenis wired, and the art tools in `tools/`.

```
template/
  index.html              preloader, nav, hero scene, marquee, about, stats, schedule (pinned
                          horizontal), wheel, sponsors, faq (+ guide character), night footer
  art.json                the art plan → tools/generate_images.py
  tools/generate_images.py  Gemini/Imagen generation + checks + cut + install + contact sheet
  tools/remove_bg.py      chroma-key cutter (also usable alone)
  src/main.js             boots everything, respects prefers-reduced-motion
  src/modules/*.js        smooth, preloader, text, scene, sections, wheel, interaction, art
  src/styles/*.css        tokens.css (palette/type), base, scene, sections, ambient
  public/assets/          processed art + manifest.json (only listed files are loaded)
  docs/                   world-bible.md, image-prompts.md (demo examples)
```

Every image slot has an **SVG/CSS fallback**; when an image is listed in `public/assets/manifest.json`
it replaces the fallback automatically. Textures in `textures/` become CSS variables
(`textures/paper-texture.webp` → `var(--art-paper-texture)`).

Re-theme: `tokens.css` first, then the HTML content, then fallbacks (SVG shapes in the scene) so the site
already looks right before the art exists. Never ship the demo theme as-is.

### 3. Art plan → generate → review (automatic)

Read `references/image-prompts.md`, then rewrite `art.json` for the new world:

- `style_anchor`: one paragraph reused for every image (style, light, palette with hex).
- One asset per image slot used in `index.html` (`data-art="scene/sky.webp"` ⇒ id `sky`, out `scene`).
- `kind`: `full` (sky, OG image) · `layer` (parallax layer, subject at the bottom, `covers` says how much)
  · `cutout` (props, characters) · `texture` (seamless).
- Mark the most characteristic image `"style_master": true` — it is generated first and sent as a style
  reference with every other image, so the whole set matches.
- `key`: `purple` (default) or `green` when the subject has purple/violet/pink in it.

Then run, from the project folder:

```bash
pip install pillow numpy          # once
python3 tools/generate_images.py art.json
```

It picks the best image model the key can use, generates, verifies each image (flat chroma backdrop,
filled layer bottom, subject survives keying) and regenerates on failure, cuts the backdrop, writes PNG +
WebP into `public/assets/<out>/`, updates `manifest.json`, and writes `art-raw/_contact-sheet.png`.

**Review loop (mandatory):** open `art-raw/_contact-sheet.png` (checkerboard shows bad edges) and
screenshots of the page. For every weak image, improve its prompt in `art.json` and run
`python3 tools/generate_images.py art.json --only <id> --force`. Typical fixes: add "no sky" / "bottom edge
filled" for layers, switch `key` to `green`, simplify the subject, strengthen the style words.

**No API key?** The script prints how to create one (Google AI Studio). Tell the user once, in two lines,
then continue: the site works with fallbacks, and `python3 tools/generate_images.py art.json --dry-run`
prints every final prompt for manual generation. When the user later drops images into `art-raw/`
(named `<id>.png`), `--process-only` installs them. Use `--mock` to test the pipeline offline.

### 4. Build the sections — the object rule

For each section, apply the object mapping. Required ingredients
(ready code in `references/motion-cookbook.md` and the template modules):

1. **Preloader** – themed, ≤ 2.5 s, gated on fonts + art.
2. **Hero scene** – 4–7 depth layers; scroll parallax with a short pin, pointer parallax on desktop,
   title revealed letter-by-letter, ambient loops on ≥ 3 objects.
3. **Themed navigation** – items are world objects with hover life; full-screen themed menu on mobile.
4. **At least two "toys"** that carry real content (spin, deal, pull, light, drag, filter).
5. **Scroll story** – one global change driven by scroll (day→night, seasons, descent, lights on).
6. **Text motion** – masked line reveals, counters, a marquee band.
7. **Texture** – grain overlay, paper/wood/felt textures, hand-drawn details.
8. **Footer as a finale** – the world's end state with oversized type.

### 5. Polish & verify (mandatory)

Go through `references/quality-checklist.md`. At minimum:

- `npm install && npm run build` without errors; `npm run preview`.
- Playwright screenshots at 1440×900 and 390×844, at 8–10 scroll positions; look at every one, fix, repeat
  at least twice. Check the console for errors.
- `prefers-reduced-motion`, keyboard focus, contrast, no horizontal scroll, images sized and lazy.

## Non-negotiables

- One theme, committed to fully. Generic "gradient blob + glassmorphism" is a failure.
- Original art and an original world — take the *techniques* from the references, never
  their assets, names, mascots or exact layouts.
- Content first: dates, location, CTA and contact reachable in one click from the top.
- Never bake text into generated images; text stays HTML.
- Never commit API keys (`.env` is git-ignored); never print the key.
- Keep it fast: total JS under ~150 KB gzipped unless WebGL is truly needed.
