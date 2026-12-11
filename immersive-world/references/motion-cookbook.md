# Motion cookbook

Every recipe below is already implemented in `template/src/modules/`. Use this file to
understand *why* and to adapt. Libraries: GSAP 3 (+ ScrollTrigger, SplitText — all free),
Lenis. No other runtime dependency is needed for an award-level result.

## 0. Ground rules

- Animate only `transform`, `opacity` (and occasionally `filter`, `clip-path`).
- CSS for **ambient loops** (cheap, runs on the compositor). GSAP for **choreography and scroll**.
- Never let a CSS `transition: transform` and GSAP drive the same element — use the individual
  CSS properties `translate` / `rotate` / `scale` for hover states instead (they compose with GSAP's `transform`).
- Tweening `filter` from `none` interpolates through `brightness(0)` (black flash): always use `fromTo` with explicit values.
- Create ScrollTriggers **in page order, pinned sections first**; call `ScrollTrigger.refresh()` after fonts/images.
- Everything behind `prefers-reduced-motion: no-preference`; content must work with JS disabled.

## 1. Smooth scroll (smooth.js)

```js
const lenis = new Lenis({ duration: 1.15 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```
Stop it when a modal/menu is open (`lenis.stop()` / `lenis.start()`); anchors use `lenis.scrollTo(el)`.

## 2. Preloader → hero choreography (preloader.js, scene.js)

1. Preloader waits for `document.fonts.ready` + hero art, with a minimum time (~1.6 s) so the
   animation reads; the counter is fake-smooth to 90 and jumps to 100 when ready.
2. Exit: contents fly up, the panel wipes away with `clip-path: inset(0 0 100% 0)` (`expo.inOut`).
3. Hero timeline overlaps the exit: layers rise in with stagger, title letters drop with
   `back.out` + random rotation, sub-copy fades, the sign swings in with `elastic.out`, nav slides down.

Directing tip: each element starts 0.05–0.15 s after the previous; total ≤ 2 s; the CTA is the last thing to settle.

## 3. Layered parallax scene (scene.js)

```html
<div class="layer" data-depth="0.35" style="--ground:#8e5d63">…</div>
```
- Scroll: hero pins for `+=90%`; each layer tweens `yPercent: -depth * 28`, `scale: 1 + depth * .06`, `scrub: 1`.
  The `--ground` colour extends each layer downward so moving it up never shows a gap.
- Pointer: `gsap.quickTo(layer, 'x')` → `-nx * depth * 46` px. Only on `(hover: hover) and (pointer: fine)`.
- Scroll story inside the hero: the sun sets (`yPercent`), the sky desaturates/darkens (`filter` via `fromTo`), title leaves.

## 4. Text (text.js)

- Hero titles: `SplitText(el, { type: 'chars' })` → letters animate in.
- Section headings: `SplitText(el, { type: 'lines', mask: 'lines' })` → lines slide up from a mask
  (`yPercent: 110, rotate: 3`, stagger .09, `expo.out`) when 85% into view.
- Counters: tween a plain object and write `Math.round(v)` in `onUpdate`; use `font-variant-numeric: tabular-nums`.

## 5. Cards & reveals

`ScrollTrigger.batch('[data-reveal-card]', { onEnter: batch => gsap.to(batch, {...stagger}) })` —
cards start `y: 80`, random `rotate(-6..6)`, and settle with `back.out(1.4)`. Tilt on hover with
`rotationX/Y` through `quickTo` and `transformPerspective: 800`.

## 6. Pinned horizontal section (sections.js → initHorizontal)

```js
const move = gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: 'none',
  scrollTrigger: { trigger: section, pin: pinEl, scrub: 1, end: () => '+=' + distance(), invalidateOnRefresh: true } });
gsap.from(card, { scrollTrigger: { trigger: card, containerAnimation: move, start: 'left 92%' }, ... });
```
Inside a horizontal section, child triggers need `containerAnimation`. Wrap in `gsap.matchMedia()`
and fall back to a vertical stack on mobile.

## 7. Scroll-driven page colour

Every section declares `data-bg` (+ `data-theme="dark"`). A trigger per section sets
`body.style.backgroundColor`; `body { transition: background-color .8s }` does the blend.
Components that sit on paper must set their own text colour (they do not inherit the theme).

## 8. Toys

- **Wheel** (wheel.js): build SVG segments in JS from the data array; spin to
  `current + 360*5 + offset-to-segment`, `power4.out`, 4.2 s; needle ticks via CSS while spinning;
  result card animates in. Always show the full list next to it so nothing is hidden behind luck.
- Other ideas: drag-to-reveal (GSAP Draggable), slot machine (three vertical tracks with different
  durations), card deal (FLIP from deck to grid), lever (Draggable with bounds + snap), lantern
  accordion (animate `height` of `<details>` content), filter chips (FLIP the grid).

## 9. Cursor, magnetic, grain

- Cursor: dot (`quickTo` 0.1 s) + ring (0.5 s) → the lag is the charm. Grows and shows `data-cursor`
  text over interactive elements. Hidden until the first `pointermove`; never on touch.
- Magnetic: `quickTo(el, 'x', { ease: 'elastic.out(1,.4)' })` to 35% of pointer offset; reset on leave.
- Grain: fixed SVG `feTurbulence` data-URI, `mix-blend-mode: multiply`, opacity .06–.12, `steps(6)` jitter.

## 10. Ambient life (ambient.css)

Cheap CSS loops, randomised with custom properties set from JS once:

```js
box.innerHTML = Array.from({ length: 18 }, () =>
  `<i style="--x:${r(30,70)}%;--s:${r(2,5)}px;--dur:${r(3,7)}s;--delay:-${r(0,7)}s;--dx:${r(-120,120)}px"></i>`).join('');
```
Negative delays start every loop mid-cycle so nothing "syncs" on load. Ideas per theme:
clouds drift, birds flap, fire flickers (`transform-box: fill-box; transform-origin: 50% 100%`),
embers rise, signs sway, stars twinkle, lanterns flicker with `steps(1)`, bulbs chase
(staggered `animation-delay`), chandeliers sway between `--from`/`--to`, spotlights drift, bubbles rise,
leaves/snow fall with per-particle `--x`/`--rotation`.

## 11. Optional WebGL

Only when the concept needs it (water, liquid distortion, 3D object). Lazy-load Three.js/OGL after
first paint, cap DPR at 1.5, pause when off-screen (IntersectionObserver), static fallback image.
