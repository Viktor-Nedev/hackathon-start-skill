import '@fontsource/bagel-fat-one';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/space-mono';
import './styles/tokens.css';
import './styles/base.css';
import './styles/scene.css';
import './styles/sections.css';
import './styles/ambient.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { loadArt } from './modules/art.js';
import { initSmoothScroll, initAnchors } from './modules/smooth.js';
import { runPreloader } from './modules/preloader.js';
import { splitText, initReveals } from './modules/text.js';
import { heroIntro, initSceneScroll, initPointerParallax } from './modules/scene.js';
import { initSectionColors, initCounters, initHorizontal, initFaq, initCountdown, initMarquees } from './modules/sections.js';
import { initWheel } from './modules/wheel.js';
import { initCursor, initMagnetic, initTilt, initNav, initParticles } from './modules/interaction.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const BASE = import.meta.env.BASE_URL + 'assets/';

// Things that must be ready before the curtain lifts: fonts + artwork.
const ready = Promise.all([document.fonts.ready, loadArt(BASE)]);

const lenis = initSmoothScroll({ reduced });
initAnchors(lenis);
initParticles();
initMarquees();
initCountdown();
initNav(lenis);
initWheel();
initFaq();

runPreloader(ready, { reduced }).then(() => {
  // Pinned sections first: their pin-spacing shifts every trigger below them.
  if (!reduced) {
    initSceneScroll();
    initHorizontal();
  }
  const [heroTitle] = splitText();
  initReveals();
  initSectionColors();
  initCounters();
  initCursor();
  initMagnetic();
  initTilt();
  if (!reduced) {
    initPointerParallax();
    heroIntro(heroTitle);
  }
  ScrollTrigger.refresh();
});
