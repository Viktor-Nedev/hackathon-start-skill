import { gsap } from 'gsap';

// "Spin the compass" toy: picks a track, rotates the wheel to it and shows its details.
// Replace TRACKS with real content — the toy must carry information, not just decoration.
const TRACKS = [
  { name: 'Wild AI', color: '#f5a524', text: 'Agents, models and tools that work off the grid. Prize: a drone kit for every member.' },
  { name: 'Climate Trail', color: '#4f9a6c', text: 'Build for forests, rivers and the people who protect them. Prize: solar backpacks.' },
  { name: 'Hardware Hike', color: '#e8582c', text: 'Sensors, boards and things that blink. Prize: a 3D printer for your team.' },
  { name: 'Play & Games', color: '#9fd0ec', text: 'Games, toys and delightful experiences. Prize: handheld consoles.' },
];

export function initWheel() {
  const root = document.querySelector('[data-wheel]');
  if (!root) return;
  const svg = root.querySelector('.compass__wheel');
  const btn = root.querySelector('.compass__btn');
  const card = document.querySelector('.track-card');
  const list = card.querySelector('.track-list');

  const segs = [...TRACKS, ...TRACKS]; // 8 segments look richer than 4
  const n = segs.length; const step = 360 / n; const R = 196;
  const NS = 'http://www.w3.org/2000/svg';
  const g = document.createElementNS(NS, 'g');
  segs.forEach((t, i) => {
    const a0 = (i * step - 90 - step / 2) * Math.PI / 180;
    const a1 = ((i + 1) * step - 90 - step / 2) * Math.PI / 180;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M0 0 L${R * Math.cos(a0)} ${R * Math.sin(a0)} A${R} ${R} 0 0 1 ${R * Math.cos(a1)} ${R * Math.sin(a1)}Z`);
    p.setAttribute('fill', t.color);
    p.setAttribute('stroke', '#fbf1dc'); p.setAttribute('stroke-width', '3');
    g.append(p);
    const label = document.createElementNS(NS, 'text');
    label.textContent = t.name;
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('transform', `rotate(${i * step}) translate(0 ${-R * .7})`);
    g.append(label);
  });
  // decorative compass ticks
  for (let i = 0; i < 64; i++) {
    const l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', 0); l.setAttribute('y1', -R + 2); l.setAttribute('x2', 0); l.setAttribute('y2', -R + (i % 8 === 0 ? 16 : 8));
    l.setAttribute('stroke', '#1d2433'); l.setAttribute('stroke-width', i % 8 === 0 ? 3 : 1.5); l.setAttribute('opacity', '.5');
    l.setAttribute('transform', `rotate(${i * 360 / 64})`);
    g.append(l);
  }
  svg.append(g);

  list.innerHTML = TRACKS.map((t) => `<li>${t.name}</li>`).join('');
  const title = card.querySelector('.track-card__title');
  const text = card.querySelector('.track-card__text');
  let rotation = 0; let spinning = false;

  btn.addEventListener('click', () => {
    if (spinning) return;
    spinning = true; root.classList.add('is-spinning');
    const pick = Math.floor(Math.random() * n);
    // segment `pick` is centered at angle pick*step; bring it to the top (0deg)
    const target = rotation + 360 * 5 + (360 - ((rotation % 360) + pick * step) % 360);
    gsap.to(g, {
      rotation: target, svgOrigin: '0 0', duration: 4.2, ease: 'power4.out',
      onComplete: () => {
        rotation = target; spinning = false; root.classList.remove('is-spinning');
        const t = segs[pick];
        title.textContent = t.name; text.textContent = t.text;
        list.querySelectorAll('li').forEach((li) => li.classList.toggle('is-active', li.textContent === t.name));
        gsap.from([title, text], { y: 20, opacity: 0, stagger: .08, duration: .7, ease: 'back.out(1.6)' });
      },
    });
  });
}
