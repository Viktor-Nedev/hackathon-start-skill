import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Scroll story: each section with data-bg recolors the page as it enters (light ↔ dark).
export function initSectionColors() {
  const body = document.body;
  const base = getComputedStyle(body).backgroundColor;
  gsap.utils.toArray('[data-bg]').forEach((section) => {
    const apply = (on) => {
      body.style.backgroundColor = on ? section.dataset.bg : base;
      body.dataset.theme = on ? (section.dataset.theme || 'light') : 'light';
    };
    ScrollTrigger.create({
      trigger: section, start: 'top 55%', end: 'bottom 55%',
      onEnter: () => apply(true), onEnterBack: () => apply(true),
    });
  });
}

// Count-up numbers: <b data-counter="300" data-prefix="$" data-suffix="k">
export function initCounters() {
  gsap.utils.toArray('[data-counter]').forEach((el) => {
    const target = +el.dataset.counter; const pre = el.dataset.prefix ?? ''; const suf = el.dataset.suffix ?? '';
    const o = { v: 0 };
    el.textContent = pre + '0' + suf;
    gsap.to(o, {
      v: target, duration: 2.2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate: () => { el.textContent = pre + Math.round(o.v) + suf; },
    });
  });
}

// Pinned horizontal schedule. Falls back to a vertical stack on mobile / reduced motion (CSS).
export function initHorizontal() {
  const section = document.querySelector('.schedule');
  const track = section?.querySelector('.schedule__track');
  if (!track) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 701px) and (prefers-reduced-motion: no-preference)', () => {
    const distance = () => track.scrollWidth - innerWidth;
    const move = gsap.to(track, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: section, pin: section.querySelector('.schedule__pin'), scrub: 1, end: () => '+=' + distance(), invalidateOnRefresh: true },
    });
    track.querySelectorAll('.ticket').forEach((t) => {
      gsap.from(t, {
        y: 120, rotate: gsap.utils.random(-14, 14), opacity: 0, ease: 'back.out(1.3)', duration: .8,
        scrollTrigger: { trigger: t, containerAnimation: move, start: 'left 92%', toggleActions: 'play none none reverse' },
      });
    });
    gsap.fromTo('.schedule__path path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: section, scrub: true, start: 'top top', end: () => '+=' + distance() } });
  });
}

// Smoothly animated <details> (lantern FAQ).
export function initFaq() {
  document.querySelectorAll('.lantern').forEach((d) => {
    const summary = d.querySelector('summary'); const body = d.querySelector('p');
    summary.addEventListener('click', (e) => {
      e.preventDefault();
      if (d.open) {
        gsap.to(body, { height: 0, opacity: 0, duration: .45, ease: 'power3.inOut', onComplete: () => { d.open = false; gsap.set(body, { clearProps: 'all' }); } });
      } else {
        d.open = true;
        gsap.from(body, { height: 0, opacity: 0, duration: .6, ease: 'expo.out', clearProps: 'all' });
      }
    });
  });
}

// Live countdown on the wooden sign.
export function initCountdown() {
  const el = document.querySelector('[data-countdown]');
  if (!el) return;
  const target = new Date(el.dataset.countdown).getTime();
  const parts = { d: el.querySelector('[data-d]'), h: el.querySelector('[data-h]'), m: el.querySelector('[data-m]'), s: el.querySelector('[data-s]') };
  const pad = (n) => String(n).padStart(2, '0');
  const tick = () => {
    let t = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const d = Math.floor(t / 86400); t -= d * 86400;
    const h = Math.floor(t / 3600); t -= h * 3600;
    const m = Math.floor(t / 60); const s = t - m * 60;
    parts.d.textContent = pad(d); parts.h.textContent = pad(h); parts.m.textContent = pad(m); parts.s.textContent = pad(s);
  };
  tick(); setInterval(tick, 1000);
}

// Seamless marquee: duplicates the track so translateX(-50%) loops; speed scales with width.
export function initMarquees() {
  document.querySelectorAll('[data-marquee] .marquee__track').forEach((track) => {
    track.innerHTML += track.innerHTML;
    track.style.setProperty('--marquee-dur', `${Math.max(18, track.scrollWidth / 90)}s`);
  });
}
