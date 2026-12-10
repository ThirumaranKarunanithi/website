import { play } from '../fx/sound';
// Tap an app icon anywhere on the page and the icon lifts, flies along an arc to that app's details while the page
// scrolls under it, lands on the app's logo or picture, and the card it lands on flashes a glossy shine.

const NAV = 84;
let active = null; // the flight in progress, so a second tap ends the first cleanly
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function arrive(target) {
  play('land');
  if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
  const shine = document.createElement('div');
  shine.className = 'fly-shine';
  target.appendChild(shine);
  target.classList.remove('fly-arrive');
  void target.offsetWidth;
  target.classList.add('fly-arrive');
  setTimeout(() => { target.classList.remove('fly-arrive'); shine.remove(); }, 1900);
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

export default function flyTo(id, fromEl) {
  const target = document.getElementById(id);
  if (!target) return;
  if (active) active();
  const startY = window.scrollY;
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  const endY = Math.max(0, Math.min(maxY, target.getBoundingClientRect().top + startY - NAV - 16));
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (reduced || !fromEl) {
    window.scrollTo({ top: endY, behavior: 'instant' });
    arrive(target);
    return;
  }

  const dest = target.querySelector('[data-fly-dest]') || target.querySelector('.cs-logo-container') || target;
  const a = fromEl.getBoundingClientRect();
  const d = dest.getBoundingClientRect();
  const shift = endY - startY;
  const size = dest === target ? 96 : Math.min(d.width, d.height, 220);
  const dx = d.left + (d.width - size) / 2 - a.left;
  const dy = d.top - shift + (d.height - size) / 2 - a.top;
  const scale = size / a.width;

  const ghost = fromEl.cloneNode(true);
  ghost.removeAttribute('id');
  ghost.setAttribute('aria-hidden', 'true');
  ghost.className = `${fromEl.className} fly-ghost`;
  Object.assign(ghost.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
  document.body.appendChild(ghost);

  const dur = Math.max(950, Math.min(1600, 800 + Math.abs(shift) * 0.08));
  play('whoosh', Math.min(1.2, dur / 1000 * 0.85));
  const fly = ghost.animate(
    [
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1, filter: 'brightness(1)' },
      { transform: 'translate(0,-28px) scale(1.3) rotate(-8deg)', opacity: 1, filter: 'brightness(1.25)', offset: 0.16 },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 90}px) scale(${(1.3 + scale) / 2}) rotate(6deg)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(0deg)`, opacity: 1, filter: 'brightness(1)' },
    ],
    { duration: dur, easing: 'cubic-bezier(.55,0,.25,1)', fill: 'forwards' },
  );

  const t0 = performance.now() + dur * 0.12;
  const sdur = dur * 0.86;
  const step = (now) => {
    const p = Math.min(1, Math.max(0, (now - t0) / sdur));
    window.scrollTo({ top: startY + shift * ease(p), behavior: 'instant' });
    if (p < 1) raf = requestAnimationFrame(step);
  };
  let raf = requestAnimationFrame(step);

  let done = false;
  const end = () => { if (done) return; done = true; active = null; cancelAnimationFrame(raf); clearTimeout(guard); ghost.remove(); };
  const guard = setTimeout(end, dur + 1200);
  active = end;

  fly.onfinish = () => {
    if (done) return;
    cancelAnimationFrame(raf);
    window.scrollTo({ top: endY, behavior: 'instant' });
    arrive(target);
    ghost.animate([{ opacity: 1, transform: `translate(${dx}px, ${dy}px) scale(${scale})` }, { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(${scale * 1.15})` }], { duration: 380, fill: 'forwards' })
      .onfinish = end;
  };
}
