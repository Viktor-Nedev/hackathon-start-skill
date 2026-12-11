import { gsap } from 'gsap';

// Themed preloader: draws the peak, counts to 100 while `ready` resolves, then lifts like a curtain.
export function runPreloader(ready, { minDuration = 1.6, reduced } = {}) {
  const el = document.querySelector('.preloader');
  if (!el) return ready;
  const count = el.querySelector('[data-count]');
  const path = el.querySelector('path');
  document.body.classList.add('is-loading');

  if (reduced) {
    return ready.then(() => { el.remove(); document.body.classList.remove('is-loading'); });
  }

  const state = { p: 0 };
  const draw = gsap.to(path, { strokeDashoffset: 0, duration: minDuration, ease: 'power2.inOut' });
  const counter = gsap.to(state, {
    p: 90, duration: minDuration, ease: 'power1.inOut',
    onUpdate: () => { count.textContent = Math.round(state.p); },
  });

  return Promise.all([ready, counter.then(), draw.then()]).then(() => new Promise((resolve) => {
    gsap.timeline({ onComplete: () => { el.remove(); resolve(); } })
      .to(state, { p: 100, duration: .35, ease: 'power2.out', onUpdate: () => { count.textContent = Math.round(state.p); } })
      .to(el.children, { y: -40, opacity: 0, stagger: .05, duration: .4, ease: 'power2.in' })
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'expo.inOut' }, '-=.1')
      .add(() => document.body.classList.remove('is-loading'), '-=.6');
  }));
}
