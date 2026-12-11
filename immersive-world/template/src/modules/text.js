import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// [data-split-chars] → letters (hero titles). [data-split-lines] → masked lines revealed on scroll.
export function splitText() {
  const chars = [...document.querySelectorAll('[data-split-chars]')].map((el) =>
    new SplitText(el, { type: 'chars', charsClass: 'split-char' }));
  document.querySelectorAll('[data-split-lines]').forEach((el) => {
    const split = new SplitText(el, { type: 'lines', mask: 'lines', linesClass: 'split-line-inner' });
    gsap.from(split.lines, {
      yPercent: 110, rotate: 3, duration: 1.1, ease: 'expo.out', stagger: .09,
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });
  return chars;
}

// Generic reveals: [data-reveal] fades up, [data-reveal-card] pops in with a little rotation, batched.
export function initReveals() {
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    if (el.closest('.hero')) return; // hero has its own choreography
    gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  batchCards('[data-reveal-card]');
}

function batchCards(selector) {
  const items = gsap.utils.toArray(selector);
  if (!items.length) return;
  gsap.set(items, { y: 80, opacity: 0, rotate: () => gsap.utils.random(-6, 6) });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, rotate: 0, stagger: .1, duration: 1, ease: 'back.out(1.4)', clearProps: 'rotate' }),
  });
}
