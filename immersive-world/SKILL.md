---
name: immersive-world
description: Build award-level, illustrated "world" websites — a themed, hand-illustrated scene made of layered image cutouts that the visitor scrolls through, with parallax, ambient animation, playful interactive sections and premium motion (smooth scroll, text reveals, preloader, magnetic UI, grain). Use this skill whenever the user asks for a landing page, event / hackathon / conference site, product launch page, portfolio or any website that should look "like tamudatathon.com", "like hackthehill.com", "awwwards-level", "a masterpiece", "illustrated", "immersive", "with animations and effects", or asks for image-generation prompts for website art. Also use it when the user supplies generated images (on a solid purple / green background) that must be cut out and placed into such a site.
---

# Immersive World — illustrated, animated websites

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

## Workflow

Follow these phases in order. Do not skip phase 1–2: the theme decides everything.

### 1. Pick the world (theme)

From the user's brief, pick ONE metaphor that the content can live inside.
Use `references/themes.md` for a catalog and the "object mapping" method.
Write a short **World Bible** (put it in `docs/world-bible.md` of the project):

- Theme in one line ("A mountain camp at golden hour that turns into a starry night as you scroll").
- Palette: 5–7 hex colors (2 darks, 2 mid, 1–2 accents, 1 paper/cream). Avoid pure #000/#fff.
- Type: 1 display face with character (themed), 1 readable body face, optional mono/label face.
- Object mapping table: every UI element → a world object
  (nav → trail signs, stats → wooden signs, schedule → train ticket, FAQ → lanterns …).
- Scroll story: what changes as the user scrolls top→bottom (time of day, season, depth, altitude…).
- Ambient life list: 4–8 small looping animations (clouds drift, fire flickers, lights chase…).

Show the World Bible to the user in a few lines before building if the theme is not obvious from the brief.

### 2. Write the image prompts

Custom illustration is what makes these sites. Produce an **asset list + prompts**
file (`docs/image-prompts.md` in the project) following `references/image-prompts.md`:

- One **style anchor** paragraph reused verbatim in every prompt (same art style, line weight,
  lighting, palette) so all images match.
- Scene layers (sky, far, mid, near, foreground) as separate wide images.
- Props/characters/cutouts as separate images on a **solid chroma background**:
  default **pure purple `#8000FF`**; switch to **pure green `#00FF00`** when the
  subject itself contains purple/violet/magenta. Never a gradient, no shadow on the
  backdrop, no floor, generous empty margin around the subject.
- Give filename, target size/aspect ratio, and where it is used, for each image.

Give the prompts to the user and keep building with the fallbacks (step 3) meanwhile;
the site must look finished even before real art arrives.

### 3. Scaffold from the template

Copy `template/` into the project (it is a Vite + vanilla JS site with GSAP +
ScrollTrigger + Lenis already wired). Then adapt — never ship the demo theme as-is.

```
template/
  index.html              sections: preloader, nav, hero scene, marquee, about, stats,
                          schedule (pinned horizontal), wheel, sponsors, faq, night footer
  src/main.js             boots everything, respects prefers-reduced-motion
  src/modules/*.js        smooth-scroll, preloader, split-text, parallax, cursor, magnetic,
                          marquee, counters, wheel, faq, sky (scroll-driven day→night), particles
  src/styles/*.css        tokens.css (palette/type/spacing), base, scene, sections, ambient
  public/assets/          drop processed art here (see public/assets/README.md)
```

Every image slot in the template has an **SVG/CSS fallback**: when the `<img>`
fails to load it stays hidden and the drawn fallback shows. When real art is
added the image replaces the fallback automatically (`.art` / `.art--ready`).

Run: `npm install && npm run dev`. Build: `npm run build`.

### 4. Process user-supplied images

When the user brings generated images:

```bash
python3 scripts/remove_bg.py input/*.png --out public/assets/props --key auto --webp
```

- `--key auto` detects the backdrop color from the image corners (purple or green), or pass `--key #8000FF`.
- It removes the key color with a soft edge, **despills** the color fringe, trims to content,
  and writes PNG + WebP (`--max 1600` limits the long edge).
- Scene layers that are not cutouts (sky) just need `--no-key --webp`.
- Check results visually (screenshot the page) — fix fringes with `--tolerance` / `--softness`.

### 5. Build the sections — the object rule

For each section, apply the object mapping from the World Bible. Required ingredients
(see `references/motion-cookbook.md` for ready code):

1. **Preloader** – themed (a counter on a sign, a fuse burning, a curtain). ≤ 2.5 s, gated on fonts + hero images.
2. **Hero scene** – 4–7 depth layers; scroll parallax (layers move at different speeds,
   slight zoom-in), pointer parallax on desktop, title revealed letter-by-letter, an ambient loop on ≥ 3 objects.
3. **Themed navigation** – items are world objects (chips, signs, tickets), with hover life
   (wobble, glow, magnetic pull). Mobile: full-screen themed menu.
4. **At least two "toys"** – interactive pieces that reward curiosity: spin a wheel, deal a card,
   pull a lever, light a lantern, drag an object, filter with chips. They must still convey real content.
5. **Scroll story** – one global change driven by scroll progress (day→night, season change,
   descent underwater, lights turning on). This is what makes it feel like a journey.
6. **Text motion** – headings split into lines/words and revealed from masks; numbers count up;
   a marquee band between sections.
7. **Texture** – grain overlay, paper/felt/wood textures, hand-drawn dividers, stickers. Flat
   untextured sections look cheap.
8. **Footer as a finale** – the world's end-state (night sky, the bottom of the ocean) with oversized type.

### 6. Polish & verify (mandatory)

Go through `references/quality-checklist.md`. At minimum:

- Screenshot desktop (1440×900) and mobile (390×844) at several scroll positions with Playwright;
  look at them and fix what is ugly. Iterate at least twice.
- `prefers-reduced-motion`: disable parallax/smooth scroll/loops, keep content readable.
- Only animate `transform`, `opacity`, `filter` (sparingly); lazy-load below-the-fold art; WebP/AVIF.
- Lighthouse-ish sanity: no layout shift on load (set width/height on images), LCP image preloaded.
- Accessibility: real buttons/links, focus styles in the theme, alt text, color contrast ≥ 4.5:1 for body text.

## Non-negotiables

- One theme, committed to fully. Generic "gradient blob + glassmorphism" is a failure.
- Original art and an original world — take the *techniques* from the references, never
  their assets, names, mascots or exact layouts.
- Content first: the toys and metaphors must make information more fun, not harder to find.
  Dates, location, CTA and contact must be reachable in one click from the top.
- Keep it fast: total JS under ~150 KB gzipped unless WebGL is truly needed.
