# Design DNA — what makes the reference sites work

Teardown of the source markup/CSS of the two reference sites plus recurring patterns
in recent awwwards Sites of the Day / Year. Use it to understand *techniques*;
never copy assets, names or exact layouts.

## 1. TAMU Datathon — "the casino"

**Framework:** Next.js (images through `/_next/image`, CSS modules, Turbopack chunks).

**Palette (most used in CSS):**

| Role | Hex |
|------|-----|
| Marquee amber / gold (primary accent) | `#ffb24c`, `#ef8700` |
| Paper / cream (text on dark, cards) | `#fdfbed` |
| Casino red (deep backgrounds, curtains) | `#750204`, `#6c0204` |
| Wood brown | `#4c321b`, `#966952` |
| Cool highlight | `#b4d8ee` |

**Type:** a playful rounded display face (Darumadrop One) used *everywhere* for headings
(54 rules), Barlow Condensed for labels, Inter for body, and **two custom "prop" faces**
(`--sched-receipt`, `--sched-voucher`) so the schedule looks like a printed receipt.
Lesson: a typeface per *object*, not just per hierarchy level.

**Art:** layered PNG cutouts on top of a background: curtains left/right, four
chandeliers, slot machines, poker table, a hero sign holding the countdown. Props are
reused across sections (chips, pool stick, eight-ball, dice, felt texture, bear dealer).

**Object mapping:**
- Nav → colored poker chips (each section has its own chip color).
- Countdown → lit hero sign.
- Event rules → "House Rules".
- Challenges → a roulette wheel you spin by pressing the ball in the middle.
- Schedule → "Cashout voucher" with a `print` keyframe (paper feeding out), live "Up next" countdown.
- Food → a menu with filter *coins* (vegan / vegetarian / gluten-free).
- Sponsors → logos on a long poker table.
- Prizes → a craps table with rolling dice (`craps-dice-roll`, `craps-die-tumble`) and a prize modal.
- FAQ → "Click on the chips to deal in!" with a bear croupier.

**Ambient animation (all pure CSS keyframes):** `sway` (chandeliers, rotate between
`--from`/`--to`), `chase` (marquee bulbs blinking in sequence), `letter-glow`, `light-on`,
`night-off`, `spot-drift` + `spot-breathe` (moving spotlights, in `cqmin` container units),
`twinkle`, `star-pulse`, `flicker`, `hum`, `chip-blink`, `guest-glance` / `guest-gesture`
(idle character animation), `apply-pop`, `blink-cursor`.
Lesson: **dozens of tiny, cheap CSS loops** create the feeling the world is alive.

## 2. Hack the Hill — "the hill"

**Framework:** Astro (`/_astro/` hashed assets, AVIF + WebP pairs for every image).

**Palette:**

| Role | Hex |
|------|-----|
| Night navy (sky/background) | `#07153e`, `#0d225f`, `#102963`, `#16357f` |
| Sunset orange | `#e66b2e`, `#b83a20` |
| Teal (highway sign green-blue) | `#72d2ca`, `#75c8ba` |
| Warm cream / sand | `#fbecb7`, `#fbe6ac`, `#f8cb93`, `#f2ba83` |
| Maroon accents | `#741416`, `#330a0a` |

**Type:** Highway Gothic (Regular, Wide, Narrow) — the actual road-sign typeface — for
stats and signs; Coolvetica for display; Rubik for body. Typography *is* the theme.

**Art:** a hero scene built from **separate layers**: `sky`, `hill2`, `hill1`,
`cloud1…cloud6`, `foreground`. Stats are illustrated highway signs; sponsor logos sit on
`snowbank-1…6` images.

**Ambient animation:** six `scene-cloud-N` keyframes (each cloud its own speed and
`--cloud-end-x`), `drift` (sway on x + bob on y with CSS vars), particle systems
`snow-fall`, `leaf-fall`, `bubble-rise` driven by CSS custom properties
(`--particle-x-1`, `--particle-rotation-1`) so each particle is unique without JS.

## 3. Awwwards patterns (recent Sites of the Day / Year)

Recurring tech tags: GSAP, ScrollTrigger, Lenis/Locomotive smooth scroll, Three.js/WebGL,
PixiJS, Lottie, Barba.js/View Transitions. Recurring features: scroll storytelling,
parallax, microinteractions, page transitions, oversized typography, horizontal sections,
game-like experiences (Site of the Year winners such as interactive portfolios and
explorable 3D worlds).

Techniques to apply:

- **Smooth scroll** (Lenis) synced with the GSAP ticker.
- **Scrubbed timelines** — animation progress tied to scroll; **pinned** sections for
  horizontal galleries or step-by-step stories.
- **Masked text reveals** — lines/words slide up from `overflow:hidden` wrappers, staggered.
- **Preloader → hero choreography** — the first 3 seconds are directed like a film opening.
- **Custom cursor** with a lerped follower, which grows/labels on interactive elements.
- **Magnetic buttons**, tilt cards, hover distortion.
- **Grain / noise overlay** for an analog, printed feel.
- **Marquees** of oversized text between sections.
- **Section color changes** driven by scroll (background flips dark ↔ light).
- **Big numbers** and stats counting up.
- **Footer as a finale** with huge type and a last flourish.

## 4. The formula

```
ONE world metaphor
+ layered illustrated scene (4–7 depths) with parallax
+ every UI element = an object of that world
+ 2+ playful toys that carry real content
+ a scroll story (time / season / depth changes)
+ 10–30 tiny ambient CSS loops
+ themed typography (a face per object type)
+ premium motion layer (smooth scroll, reveals, preloader, cursor, grain)
= "masterpiece"
```
