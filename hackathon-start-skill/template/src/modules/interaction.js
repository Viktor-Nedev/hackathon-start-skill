import { gsap } from 'gsap';

// Custom cursor: dot + lerped ring; grows and shows a label over [data-cursor] / links.
export function initCursor() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const cursor = document.querySelector('.cursor');
  if (!cursor) return;
  document.documentElement.classList.add('has-cursor');
  const dot = cursor.querySelector('.cursor__dot'); const ring = cursor.querySelector('.cursor__ring');
  const label = cursor.querySelector('.cursor__label');
  const dx = gsap.quickTo(dot, 'x', { duration: .1 }); const dy = gsap.quickTo(dot, 'y', { duration: .1 });
  const rx = gsap.quickTo(ring, 'x', { duration: .5, ease: 'power3.out' }); const ry = gsap.quickTo(ring, 'y', { duration: .5, ease: 'power3.out' });
  window.addEventListener('pointermove', (e) => { cursor.classList.add('is-active'); dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor], a, button, summary');
    cursor.classList.toggle('is-hover', !!t);
    label.textContent = t?.dataset.cursor ?? '';
  });
}

// Magnetic elements pull toward the pointer and spring back.
export function initMagnetic() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1, .4)' });
    const y = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1, .4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * .35); y((e.clientY - r.top - r.height / 2) * .35);
    });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });
}

// 3D tilt cards.
export function initTilt() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach((el) => {
    gsap.set(el, { transformPerspective: 800 });
    const rx = gsap.quickTo(el, 'rotationX', { duration: .5, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: .5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - .5) * 14); rx(-((e.clientY - r.top) / r.height - .5) * 14);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

// Nav: hide on scroll down, show on scroll up; mobile full-screen menu.
export function initNav(lenis) {
  const nav = document.querySelector('.nav');
  const burger = nav.querySelector('.nav__burger'); const menu = document.getElementById('menu');
  let last = 0;
  const onScroll = (y) => {
    if (menu.classList.contains('is-open')) return;
    gsap.to(nav, { yPercent: y > last && y > 200 ? -130 : 0, duration: .5, ease: 'power3.out', overwrite: 'auto' });
    last = y;
  };
  if (lenis) lenis.on('scroll', ({ scroll }) => onScroll(scroll)); else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  const toggle = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); lenis?.stop(); }
    else { menu.classList.remove('is-open'); setTimeout(() => { menu.hidden = true; }, 700); lenis?.start(); }
  };
  burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });
}

// Embers / stars: each particle gets random CSS vars, CSS does the animation (zero JS per frame).
export function initParticles() {
  const r = gsap.utils.random;
  document.querySelectorAll('[data-particles]').forEach((box) => {
    box.innerHTML = Array.from({ length: +box.dataset.particles }, () =>
      `<i style="--x:${r(30, 70)}%;--s:${r(2, 5)}px;--dur:${r(3, 7)}s;--delay:-${r(0, 7)}s;--dx:${r(-120, 120)}px"></i>`).join('');
  });
  document.querySelectorAll('[data-stars]').forEach((box) => {
    box.innerHTML = Array.from({ length: +box.dataset.stars }, () =>
      `<i style="--x:${r(0, 100)}%;--y:${r(0, 100)}%;--s:${r(1, 3.2)}px;--dur:${r(2, 6)}s;--delay:-${r(0, 6)}s"></i>`).join('');
  });
}
