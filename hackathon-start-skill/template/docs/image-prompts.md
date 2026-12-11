# Image prompts — Basecamp (demo world)

Generate each image below with any image tool (Gemini, ChatGPT, Midjourney, Ideogram, Flux…),
save it as `art-raw/<file name>` (or just send it to the agent and say which one it is), then run
`python3 tools/art.py install art.json`. Until an image exists the site shows its drawn fallback.

> **Start with `mountains-mid.png`** — it sets the style. For every other image upload it as a
> style reference ("match the exact art style of this image, do not copy its content";
> Midjourney: `--sref <its URL>`), so the whole set looks like one illustrator made it.

> Background rule: cutouts and layers are generated on **solid purple `#8000FF`**. If a subject itself contains that colour, switch its `key` in `art.json` and regenerate.

| # | File (`art-raw/`) | Ratio | Background | Used in |
|---|---|---|---|---|
| 01 | `mountains-mid.png` | 16:9 | purple #8000FF above the subject | hero, layer 2 |
| 02 | `sky.png` | 16:9 | full scene, no key | hero, layer 0 |
| 03 | `mountains-far.png` | 16:9 | purple #8000FF above the subject | hero, layer 1 |
| 04 | `hills-near.png` | 16:9 | purple #8000FF above the subject | hero, layer 3 |
| 05 | `foreground-camp.png` | 16:9 | purple #8000FF above the subject | hero, layer 4 |
| 06 | `cloud-1.png` | 3:2 | purple #8000FF | drifting clouds |
| 07 | `cloud-2.png` | 3:2 | purple #8000FF | drifting clouds |
| 08 | `cloud-3.png` | 3:2 | purple #8000FF | drifting clouds |
| 09 | `mascot-marmot.png` | 2:3 | purple #8000FF | FAQ guide character |
| 10 | `paper-texture.png` | 1:1 | seamless, no key | cards (CSS var) |
| 11 | `og-image.png` | 16:9 | full scene, no key | social preview |

### 01 · mountains-mid.png  ← style master, generate first
```
A middle-distance mountain range with three or four bold peaks, two of them with small cream #FBF1DC snow caps, mauve #8E5D63 rock with warm amber rim light on the left-facing slopes and a few soft ridges. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. The subject spans the full width of the image, continues past the left and right edges, occupies the lower 40% of the frame and its bottom edge is completely filled to the bottom of the image. Everything above the subject's top silhouette is a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no texture, no glow or light bleeding into the background, no cast shadow on the background, no reflections of the background colour on the subject. No sky, no clouds, no sun. Aspect ratio 16:9, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 02 · sky.png
```
A wide panoramic golden-hour sky for a website hero background: smooth vertical gradient from soft sky blue #8FC3E0 at the top through warm peach to glowing amber #F5A524 near the horizon, a large soft glowing sun low in the center, a few faint thin haze streaks. Only sky: no mountains, no clouds, no ground. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. Full-bleed scene that fills the entire frame, nothing important near the edges. Aspect ratio 16:9, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 03 · mountains-far.png
```
A distant mountain range seen from far away, a long silhouette of jagged peaks, hazy dusty rose #D39A86 colour with soft lighter atmospheric haze near the ridgeline, very little detail. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. The subject spans the full width of the image, continues past the left and right edges, occupies the lower 45% of the frame and its bottom edge is completely filled to the bottom of the image. Everything above the subject's top silhouette is a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no texture, no glow or light bleeding into the background, no cast shadow on the background, no reflections of the background colour on the subject. No sky, no clouds, no sun. Aspect ratio 16:9, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 04 · hills-near.png
```
Gentle rolling green hills in the near distance with scattered stylized pine trees in small groups on the left and right, pine green #3E5B4C hills with darker #2A4639 trees, soft amber light on the hill tops. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. The subject spans the full width of the image, continues past the left and right edges, occupies the lower 30% of the frame and its bottom edge is completely filled to the bottom of the image. Everything above the subject's top silhouette is a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no texture, no glow or light bleeding into the background, no cast shadow on the background, no reflections of the background colour on the subject. No sky, no clouds, no sun. Aspect ratio 16:9, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 05 · foreground-camp.png
```
The foreground of a cozy mountain campsite: a dark forest-green #1D332B meadow, one orange #E8582C A-frame tent slightly left of center and one amber #F5A524 tent slightly right of center, an empty small stone fire ring exactly in the center between them (no logs, no flames: the fire is animated in code), two tall dark pine trees cropped by the left and right edges, a few rocks and tufts of grass, warm firelight on the tents. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. The subject spans the full width of the image, continues past the left and right edges, occupies the lower 25% of the frame and its bottom edge is completely filled to the bottom of the image. Everything above the subject's top silhouette is a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no texture, no glow or light bleeding into the background, no cast shadow on the background, no reflections of the background colour on the subject. No sky, no clouds, no sun. Aspect ratio 16:9, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 06 · cloud-1.png
```
A single fluffy stylized cloud, wide and flat with three bumps, warm cream #FBF1DC with a soft peach underside and amber rim light from the left. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. Isolated single subject centered on a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no texture, no glow or light bleeding into the background, no cast shadow on the background, no reflections of the background colour on the subject, at least 10% empty margin on all sides, the subject does not touch the edges, nothing else in the frame. Aspect ratio 3:2, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 07 · cloud-2.png
```
A single small round stylized cloud with two bumps, warm cream #FBF1DC with a soft peach underside and amber rim light from the left. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. Isolated single subject centered on a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no texture, no glow or light bleeding into the background, no cast shadow on the background, no reflections of the background colour on the subject, at least 10% empty margin on all sides, the subject does not touch the edges, nothing else in the frame. Aspect ratio 3:2, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 08 · cloud-3.png
```
A single long stylized cloud with many small bumps, warm cream #FBF1DC with a soft peach underside and amber rim light from the left. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. Isolated single subject centered on a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no texture, no glow or light bleeding into the background, no cast shadow on the background, no reflections of the background colour on the subject, at least 10% empty margin on all sides, the subject does not touch the edges, nothing else in the frame. Aspect ratio 3:2, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 09 · mascot-marmot.png
```
A friendly chubby marmot park-ranger character standing upright and waving with one paw, wearing a small amber #F5A524 bandana and a tiny ranger hat, holding a lantern in the other paw, full body, three-quarter view. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. Isolated single subject centered on a perfectly flat, solid, uniform pure purple background (#8000FF), no gradient, no vignette, no texture, no glow or light bleeding into the background, no cast shadow on the background, no reflections of the background colour on the subject, at least 10% empty margin on all sides, the subject does not touch the edges, nothing else in the frame. Aspect ratio 2:3, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 10 · paper-texture.png
```
Seamless tileable texture of warm cream #FBF1DC recycled paper with very subtle fibers and soft grain. Seamless tileable texture, top-down, flat even lighting, no perspective, no objects. Aspect ratio 1:1, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

### 11 · og-image.png
```
A wide cinematic illustration of a cozy mountain campsite at golden hour: layered dusty rose and mauve mountain ranges with snow caps, green hills with pine trees, two glowing tents and a campfire in the foreground, a large warm sun low in a peach and blue sky, fluffy cream clouds, generous empty sky in the upper third for a title. Flat-shaded 2D vector illustration in a warm retro national-park poster style, bold simple shapes, soft painterly gradients inside each shape, subtle paper grain texture, warm golden-hour light coming from the center-left, limited palette of cream #FBF1DC, amber #F5A524, ember orange #E8582C, dusty rose #D39A86, mauve #8E5D63, pine green #3E5B4C, deep forest #1D332B and sky blue #8FC3E0, storybook proportions, crisp clean edges, no outlines, cohesive illustrated game world. Full-bleed scene that fills the entire frame, nothing important near the edges. Aspect ratio 16:9, very high resolution. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border, no photorealism, no people unless asked, no duplicate objects.
```

## Tips

- Generate 2–4 variants and keep the one closest to the style master.
- Midjourney: add `--ar <ratio> --style raw`; reuse `--sref` and `--seed` for consistency.
- Never let the tool write text in the image — text is HTML.
- Fire, smoke and glass are hard to cut out; they are animated in code instead.
