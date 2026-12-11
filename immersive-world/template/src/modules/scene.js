import { gsap } from 'gsap';

// Layered hero scene:
//  • intro choreography after the preloader
//  • scroll parallax — the hero pins briefly while layers slide at speeds set by data-depth
//  • pointer parallax on desktop — layers follow the mouse by depth
export function heroIntro(titleSplit) {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.scene .layer:not(.layer--sky)', { yPercent: (i) => 8 + i * 6, duration: 1.8, stagger: .08 })
    .from(titleSplit?.chars ?? [], { yPercent: 120, rotate: () => gsap.utils.random(-25, 25), opacity: 0, duration: 1.2, stagger: .045, ease: 'back.out(1.6)' }, .25)
    .from('.hero [data-reveal]', { y: 24, opacity: 0, duration: 1, stagger: .12 }, .6)
    .from('.hero__sign', { yPercent: 140, rotate: 12, duration: 1.4, ease: 'elastic.out(1, .6)' }, .8)
    .from('.nav', { yPercent: -150, duration: 1.2 }, .7)
    .from('.hero__scroll', { opacity: 0, duration: 1 }, 1.4);
  return tl;
}

export function initSceneScroll() {
  const hero = document.querySelector('.hero');
  const layers = gsap.utils.toArray('.scene [data-depth]');
  const tl = gsap.timeline({
    scrollTrigger: { trigger: hero, start: 'top top', end: '+=90%', scrub: 1, pin: true, pinSpacing: true },
    defaults: { ease: 'none' },
  });
  layers.forEach((layer) => {
    const depth = parseFloat(layer.dataset.depth) || 0;
    tl.to(layer, { yPercent: -depth * 28, scale: 1 + depth * .06 }, 0);
  });
  tl.to('.hero__copy', { yPercent: -60 }, 0)
    .to('.hero__copy', { opacity: 0, duration: .35 }, 0)
    .to('.sun', { yPercent: 70, scale: 1.15 }, 0)
    .fromTo('.sky-fallback', { filter: 'saturate(1) brightness(1) hue-rotate(0deg)' }, { filter: 'saturate(1.25) brightness(.78) hue-rotate(-10deg)' }, 0)
    .to('.hero__scroll', { opacity: 0, duration: .2 }, 0);
}

export function initPointerParallax() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const layers = gsap.utils.toArray('.scene [data-depth]').map((el) => ({
    depth: parseFloat(el.dataset.depth) || 0,
    x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' }),
    r: gsap.quickTo(el, 'rotationY', { duration: 1.2, ease: 'power3.out' }),
  }));
  window.addEventListener('pointermove', (e) => {
    const nx = e.clientX / innerWidth - .5;
    layers.forEach(({ depth, x }) => x(-nx * depth * 46));
  });
}
