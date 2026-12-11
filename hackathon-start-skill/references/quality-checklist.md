# Quality checklist — "would this win Site of the Day?"

Go through every line before calling the site done. Screenshot, look, fix, repeat.

## Concept
- [ ] One world, obvious within 1 second of landing.
- [ ] Every UI element is an object of that world (nav, stats, schedule, FAQ, CTA, footer).
- [ ] At least 2 interactive toys that carry real content.
- [ ] A scroll story: something global changes from top to bottom.
- [ ] Footer is a finale, not an afterthought.

## Art
- [ ] All images share the style anchor (same light direction, palette, line weight).
- [ ] No chroma fringe on cutouts (check on light AND dark backgrounds, zoom 200%).
- [ ] No text baked into images.
- [ ] Scene layers are wide enough: no edges visible during pointer/scroll parallax.
- [ ] Drop shadows are added in CSS and match the scene light.

## Motion
- [ ] Preloader ≤ 2.5 s, hero choreography ≤ 2 s, nothing blocks reading for longer.
- [ ] ≥ 10 ambient loops, all desynchronised (random negative delays).
- [ ] No jank: only transform/opacity animated; no CSS transition fighting GSAP on the same property.
- [ ] Scrubbed animations use `scrub: 1` (smoothing) not `true` for large movements.
- [ ] `prefers-reduced-motion`: no smooth scroll, no pins, no parallax, loops stopped, content intact.

## Typography
- [ ] Display face has character and fits the world; body face is highly readable (≥ 16 px).
- [ ] Headings use `clamp()`; no orphan words on the hero title at 1440, 1024, 390 widths.
- [ ] Numbers use tabular figures where they change (counters, countdowns).

## Responsive
- [ ] 390×844, 768×1024, 1440×900, 1920×1080 screenshots checked.
- [ ] Mobile: horizontal pin becomes vertical; menu is full-screen and themed; tap targets ≥ 44 px.
- [ ] No horizontal scroll (`overflow-x: clip` on body; check rotated marquees).

## Performance
- [ ] Images in WebP/AVIF, sized to their display size (≤ 2560 wide for scene layers, ≤ 1600 for props).
- [ ] Hero art preloaded or awaited by the preloader; below-the-fold art lazy.
- [ ] Width/height or aspect-ratio set on images (no layout shift).
- [ ] JS ≤ ~150 KB gzip; fonts self-hosted, subset, `font-display: swap`.

## Accessibility & content
- [ ] Semantic landmarks, skip link, one `h1`, real `<button>`/`<a>`, `<details>` for FAQ.
- [ ] Focus styles visible and themed; keyboard can use every toy.
- [ ] Body text contrast ≥ 4.5:1 on every section background (cards set their own text colour).
- [ ] Decorative layers `aria-hidden="true"` / empty `alt`; meaningful images described.
- [ ] Dates, location, CTA and contact reachable in one click from the top.

## Final pass
- [ ] No console errors, no 404s.
- [ ] Meta title/description, OG image, favicon in theme.
- [ ] The site has at least one "how did they do that?" moment. If not, add one.
