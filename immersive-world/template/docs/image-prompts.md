# Image prompts — demo world "Basecamp" (mountain camp at golden hour)

**Automatic (recommended):** with a Gemini API key set, run `npm run art` — every image below is
generated from `art.json`, checked, cut out and installed. This file is the manual alternative:
generate the images yourself, save them in `art-raw/` with the given file names, then run the
commands in **Processing**. Until an image exists the site shows its drawn SVG fallback, so you can
add art one file at a time.

> Background rule: cutouts are generated on **solid pure purple `#8000FF`**.
> Nothing in this palette is purple, so purple is safe here. If a future object contains
> purple/violet/pink, generate it on **pure green `#00FF00`** instead.

## Style anchor (already included in every prompt below)

`Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world`

## Asset list

| # | File (in `art-raw/`) | Size / ratio | Background | Used in |
|---|----------------------|--------------|------------|---------|
| 01 | `sky.png` | 2560×1440 · 16:9 | full scene, no key | hero layer 0 |
| 02 | `mountains-far.png` | 2912×1632 · 16:9 | purple above the ridge | hero layer 1 |
| 03 | `mountains-mid.png` | 2912×1632 · 16:9 | purple above the ridge | hero layer 2 |
| 04 | `hills-near.png` | 2912×1632 · 16:9 | purple above the hills | hero layer 3 |
| 05 | `foreground-camp.png` | 2912×1632 · 16:9 | purple above the ground | hero layer 4 |
| 06 | `cloud-1.png` | 1:1 | purple | drifting clouds |
| 07 | `cloud-2.png` | 1:1 | purple | drifting clouds |
| 08 | `cloud-3.png` | 1:1 | purple | drifting clouds |
| 09 | `mascot-marmot.png` | 2:3 | purple | optional: FAQ guide character |
| 11 | `paper-texture.png` | 1024×1024 | seamless, no key | optional: card texture |
| 12 | `og-image.png` | 1200×630 | full scene | social preview |

---

### 01 · sky.png
```
A wide panoramic golden-hour sky for a website hero background: smooth vertical gradient from soft sky blue #8FC3E0 at the top through warm peach to glowing amber #F5A524 near the horizon, a large soft glowing sun low in the center, a few faint thin haze streaks, nothing else, no mountains, no clouds, no ground. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. 16:9 aspect ratio, very high resolution. No text, no letters, no logos, no watermark, no signature, no frame, no border, no photorealism.
```

### 02 · mountains-far.png
```
A distant mountain range seen from far away, a long silhouette of jagged peaks spanning the full width of the image and continuing past both edges, hazy dusty rose #D39A86 color with very soft lighter atmospheric haze at the top, very little detail, the range occupies only the lower 45% of the frame and its bottom edge is completely filled to the bottom of the image. Everything above the ridgeline is a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no sky, no clouds, no sun, no glow bleeding into the purple. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. 16:9, very high resolution. No text, no logos, no watermark, no frame, no photorealism.
```

### 03 · mountains-mid.png
```
A middle-distance mountain range with three or four bold peaks, two of them with small cream #FBF1DC snow caps, mauve #8E5D63 rock with warm amber rim light on the left-facing slopes and a few soft ridges, spanning the full width and continuing past both edges, the range occupies the lower 40% of the frame and its bottom edge is completely filled to the bottom of the image. Everything above the ridgeline is a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no sky, no clouds, no glow, no shadow on the background. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. 16:9, very high resolution. No text, no logos, no watermark, no frame, no photorealism.
```

### 04 · hills-near.png
```
Gentle rolling green hills in the near distance with scattered stylized pine trees in small groups on the left and right, pine green #3E5B4C hills with darker #2A4639 trees, soft amber light on the hill tops, the hills span the full width and continue past both edges, they occupy the lower 30% of the frame and the bottom edge is completely filled to the bottom of the image. Everything above the hills and trees is a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no sky, no glow, no shadow on the background. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. 16:9, very high resolution. No text, no logos, no watermark, no frame, no photorealism.
```

### 05 · foreground-camp.png
```
The foreground of a cozy mountain campsite: a dark forest-green #1D332B meadow along the bottom of the image, one orange #E8582C A-frame tent slightly left of center and one amber #F5A524 tent slightly right of center, an empty small stone fire ring exactly in the center between them (no logs, no flames: the fire is animated separately in code), two tall dark pine trees cropped by the left and right edges, a few rocks and tufts of grass, warm firelight glow on the tents. The camp occupies the lower 25% of the frame and the bottom edge is completely filled to the bottom of the image. Everything above is a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no sky, no glow on the background, no cast shadow on the background. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. 16:9, very high resolution. No text, no logos, no watermark, no frame, no people, no photorealism.
```

### 06–08 · cloud-1.png, cloud-2.png, cloud-3.png
Generate three variations (change the bracketed part).
```
A single fluffy stylized cloud [wide and flat with three bumps | small and round with two bumps | long cloud with many small bumps], warm cream #FBF1DC with a soft peach underside and amber rim light from the left, isolated single object centered on a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no cast shadow, no reflections of the background color on the object, at least 10% empty margin on all sides, the cloud does not touch the edges. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, crisp clean edges, no outlines. 1:1. No text, no logos, no watermark, no frame, no photorealism.
```

### 09 · mascot-marmot.png (optional)
```
A friendly chubby marmot park ranger character standing upright and waving with one paw, wearing a small amber #F5A524 bandana and a tiny ranger hat, holding a lantern in the other paw, full body, three-quarter view, isolated single character centered on a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no floor, no cast shadow, no reflections of the background color on the character, at least 10% empty margin on all sides. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light from the left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B, storybook proportions, crisp clean edges, no outlines. 2:3. No text, no logos, no watermark, no frame, no photorealism.
```

### 10 · lantern.png (optional)
```
A vintage camping lantern with a brass frame, glass globe and a glowing warm amber flame inside, front view, isolated single object centered on a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no floor, no cast shadow, no light glow spilling onto the background, at least 10% empty margin on all sides. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, deep forest #1D332B, crisp clean edges, no outlines. 2:3. No text, no logos, no watermark, no frame, no photorealism.
```

### 11 · paper-texture.png (optional)
```
Seamless tileable texture of warm cream #FBF1DC recycled paper with very subtle fibers and soft grain, top-down, flat even lighting, no perspective, no shadows, no objects, 1024×1024. No text, no watermark.
```

### 12 · og-image.png
```
A wide cinematic illustration of a cozy mountain campsite at golden hour: layered dusty rose and mauve mountain ranges with snow caps, green hills with pine trees, two glowing tents and a campfire in the foreground, a large warm sun low in a peach and blue sky, fluffy cream clouds, generous empty sky in the upper third for a title. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, crisp clean edges, no outlines. 1200×630 (1.91:1). No text, no letters, no logos, no watermark, no frame, no photorealism.
```

---

## Processing

From the template folder (`pip install pillow numpy` once):

```bash
# 01 sky — no background removal
python3 tools/remove_bg.py art-raw/sky.png --out public/assets/scene --no-key --webp --max 2560 --manifest public/assets/manifest.json

# 02–05 scene layers — remove purple but keep the full canvas so the layers stay aligned
python3 tools/remove_bg.py art-raw/mountains-far.png art-raw/mountains-mid.png art-raw/hills-near.png art-raw/foreground-camp.png --out public/assets/scene --no-trim --webp --max 2912 --manifest public/assets/manifest.json

# 06–10 cutouts — remove purple and trim
python3 tools/remove_bg.py art-raw/cloud-*.png art-raw/mascot-marmot.png art-raw/lantern.png --out public/assets/props --webp --manifest public/assets/manifest.json
```

Then reload the dev server: every image listed in `public/assets/manifest.json` replaces its
fallback automatically. If an edge shows a purple fringe, re-run that file with
`--tolerance 55 --edge 3`; if parts of the object disappear, lower `--hue-tol` to 12.

## Tips for consistency

- Generate `mountains-mid.png` first. When it looks right, use it as the **style reference** for all
  other images (Midjourney `--sref <url>`, or upload it to ChatGPT / Gemini / Ideogram with "match this exact style").
- Keep the same seed where the tool supports it.
- Midjourney suffix: `--ar 16:9 --style raw --s 100` (layers) or `--ar 1:1` (props).
