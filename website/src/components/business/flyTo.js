import { play } from '../fx/sound';
import { room, upright } from '../../journey/rooms';
import paHero from '../../assets/pa-hero.webp';
import './cine.css';
// Tap an app and the page becomes one camera shot. The lens goes into the app's own room until it fills a cinema
// frame; the logo rises off its tile and takes its place over the app's name; the room is held while a lamp passes; then the
// camera draws back and the room comes to rest exactly in the picture of that app's card, further down the page. There is no cut:
// the picture that leaves the icon is the one that lands. A tap, a key or a scroll plays the rest quickly.

const NAV = 84, IN = 1050, HOLD = 760, OUT = 1080;
const GO = 'cubic-bezier(.74,0,.16,1)', REST = 'cubic-bezier(.16,.84,.24,1)', LEAVE = 'cubic-bezier(.6,0,.8,.3)';
let active = null, seen = 0;

const nameOf = (id) => id.replace(/^(app|product)-/, '');
const upStanding = () => window.innerWidth < window.innerHeight;
/** The room to show: wide on a wide screen, upright on a phone. */
function pictureFor(id) {
  const n = nameOf(id), r = room(n), up = upright(n);
  if (upStanding() ? up.src : !r.wide) return { src: up.src, set: up.srcSet, fx: 0.5, fy: 0.5, ratio: 0.8 };
  return { src: r.wide, set: r.wideSet, fx: n === 'pa' ? 0.22 : 0.69, fy: 0.5, ratio: 16 / 9 };
}
const load = (p) => {
  const im = new Image(); im.alt = ''; im.decoding = 'async';
  im.sizes = `${Math.round(Math.max(window.innerWidth, window.innerHeight * p.ratio) * 1.06)}px`;
  if (p.set) im.srcset = p.set;
  im.src = p.src; return im;
};
const kept = new Map();
/** Called when a finger or the mouse comes near an icon, so the room is there by the time it is tapped. */
export function ready(id) {
  const p = pictureFor(id); if (!p.src) return null;
  const key = p.src + upStanding(); if (!kept.has(key)) kept.set(key, { im: load(p), p });
  return kept.get(key);
}

function settle(target) {
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.style.outline = 'none';
  target.focus({ preventScroll: true });
}
const landAt = (target) => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(max, target.getBoundingClientRect().top + window.scrollY - NAV - 16));
};
const el = (cls, parent, tag = 'div') => { const n = document.createElement(tag); n.className = cls; parent?.appendChild(n); return n; };
const inset = (r, W, H, rad) => `inset(${r.top}px ${W - r.right}px ${H - r.bottom}px ${r.left}px round ${rad}px)`;
const box = (r, rad) => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.right - r.left}px`, height: `${r.bottom - r.top}px`, borderRadius: `${rad}px` });
const radius = (n) => parseFloat(getComputedStyle(n).borderTopLeftRadius) || 0;
/** Where the whole picture stands when its subject looks through the window `r`. */
const through = (r, p, W, H) => {
  const w = r.right - r.left, h = r.bottom - r.top, s = Math.max(w / 2 / (W * Math.min(p.fx, 1 - p.fx)), h / 2 / (H * Math.min(p.fy, 1 - p.fy))) * 1.04;
  return `translate(${(r.left + r.right) / 2 - p.fx * W * s}px, ${(r.top + r.bottom) / 2 - p.fy * H * s}px) scale(${s})`;
};
// Both pictures of a room are taken in the same studio with known lenses, so we know which part of the wide one the upright one shows:
// left, top, width, height, as shares of the wide picture. (Trades have the tall lens, the Suite's rooms the card's.)
const TALL = [0.5051, 0.022, 0.4515, 1.2308], CARD = [0.5467, 0.1363, 0.356, 0.7912];
/** Where a whole picture really stands when it is fitted into the box `b`. */
function fitted(b, iw, ih, css) {
  const k = (css.objectFit === 'contain' ? Math.min : Math.max)(b.width / iw, b.height / ih), w = iw * k, h = ih * k, at = css.objectPosition.split(' ').map((v) => parseFloat(v) / 100);
  return { left: b.left + (b.width - w) * at[0], top: b.top + (b.height - h) * at[1], width: w, height: h };
}
const content = (img) => {
  const q = img.getBoundingClientRect(), css = getComputedStyle(img), k = q.width / img.offsetWidth, pad = (parseFloat(css.paddingLeft) || 0) * k;
  return fitted({ left: q.left + pad, top: q.top + pad, width: q.width - 2 * pad, height: q.height - 2 * pad }, img.naturalWidth, img.naturalHeight, css);
};
const move = (x, y, k) => `translate(${x}px, ${y}px) scale(${k})`;
/** Lays a copy of the page's own picture over the room so that every object in the two falls on itself, and keeps them locked while the camera moves. */
function lock(img, part, film) {
  const q = content(img), k = q.width / part.width, n = el('cine-plate', film);
  Object.assign(n.style, { left: '0', top: '0', width: `${q.width}px`, height: `${q.height}px` });
  const [soft, whole] = ['cine-soft', ''].map((c) => { const i = el(c, n, 'img'); i.src = img.currentSrc || img.src; i.alt = ''; return i; }); // one with melting sides for the open room, one whole for the card
  return { n, soft, whole, view: move(q.left - k * part.left, q.top - k * part.top, k), here: move(q.left, q.top, 1), there: (z, zx, zy) => move(zx + z * part.left, zy + z * part.top, (z * part.width) / q.width) };
}
const picked = (n) => n && [...n.querySelectorAll('img')].find((i) => !i.classList.contains('app-ico-badge'));

export default async function flyTo(app, fromEl) {
  const id = app.id, target = document.getElementById(id);
  if (!target) return;
  if (active) active();
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, shot = ready(id);
  if (still || !fromEl || !shot || !Element.prototype.animate) { window.scrollTo({ top: landAt(target), behavior: 'instant' }); settle(target); return; }

  const W = window.innerWidth, H = window.innerHeight, up = upStanding(), { im, p } = shot, a = fromEl.getBoundingClientRect(), ra = radius(fromEl), photo = !!app.photo;
  const stage = el('cine', document.body); stage.setAttribute('aria-hidden', 'true'); if (nameOf(id) === 'pa') stage.classList.add('is-pa');
  const dark = el('cine-dark', stage), rig = el('cine-rig', stage), film = el('cine-film', rig), view = el('cine-shot', film);
  view.appendChild(im.cloneNode()); let lampAt = null;
  if (nameOf(id) === 'pa') { // her lamp hangs in the alcove of her room
    const lamp = el('', view, 'img'), w = up ? H * 0.27 : Math.min(W * 0.42, H * 0.7); lamp.src = paHero; lamp.alt = '';
    lampAt = { left: up ? (W - w) / 2 : W * 0.02 + H * 0.04, top: H * (up ? 0.13 : 0.17), width: w, height: w };
    Object.assign(lamp.style, { inset: 'auto', left: `${lampAt.left}px`, top: `${lampAt.top}px`, width: `${w}px`, height: `${w}px`, mixBlendMode: 'screen', WebkitMaskImage: 'radial-gradient(closest-side, #000 74%, transparent 96%)', maskImage: 'radial-gradient(closest-side, #000 74%, transparent 96%)' });
  }
  // the part of this view that the upright picture shows
  const whole = fitted({ left: 0, top: 0, width: W, height: H }, im.naturalWidth || p.ratio * 1000, im.naturalHeight || 1000, { objectFit: 'cover', objectPosition: '50% 50%' }), see = up || !room(nameOf(id)).wide ? [0, 0, 1, 1] : photo ? TALL : CARD;
  let part = { left: whole.left + see[0] * whole.width, top: whole.top + see[1] * whole.height, width: see[2] * whole.width, height: see[3] * whole.height };
  if (lampAt) part = lampAt;
  const Z = 1.05, zoomed = [Z, p.fx * W * (1 - Z), p.fy * H * (1 - Z)]; // how far the lens keeps creeping in while the room is held
  const shade = el('cine-shade', film), sweep = el('cine-sweep', film), edge = el('cine-edge', rig);
  // the name, and the logo that travels from its tile to the name and on to the card
  const name = el('cine-name', stage), logoSrc = app.badge || app.logo, spot = logoSrc ? el('cine-spot', name) : null, big = el('', el('cine-line', name), 'span'), small = el('', el('cine-line', name), 'span');
  el('', big, 'b').textContent = app.name; el('', small, 'small').textContent = app.line || app.tag || '';
  const mark = (logoSrc && fromEl.querySelector(app.badge ? '.app-ico-badge' : 'img')) || null, logo = mark ? el('cine-logo', stage) : null;

  const runs = new Set(); let rate = seen++ ? 1.18 : 1, over = false;
  const run = (n, frames, o) => { const x = n.animate(frames, { fill: 'both', ...o }); x.playbackRate = rate; runs.add(x); return x; };
  const hurry = (e) => { if (e?.type === 'keydown' && ['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) return; if (e?.cancelable) e.preventDefault(); rate = 4; runs.forEach((x) => { x.playbackRate = 4; }); };
  const end = () => { if (over) return; over = true; if (active === end) active = null; window.removeEventListener('keydown', hurry); window.removeEventListener('resize', end); clearTimeout(guard); stage.remove(); runs.forEach((x) => { if (x.effect?.target?.isConnected) x.cancel(); }); };
  const guard = setTimeout(() => { window.scrollTo({ top: landAt(target), behavior: 'instant' }); end(); }, 9000);
  active = end;
  stage.addEventListener('pointerdown', hurry); stage.addEventListener('wheel', hurry, { passive: false }); stage.addEventListener('touchmove', hurry, { passive: false });
  window.addEventListener('keydown', hurry); window.addEventListener('resize', end);
  const until = (test, ms) => new Promise((ok) => { const t = performance.now(), look = () => (over || test() || performance.now() - t > ms ? ok() : setTimeout(look, 30)); look(); });

  // ----- in: from the icon to a cinema frame -----
  const bar = Math.round(up ? H * 0.07 : Math.max(H * 0.045, (H - W / 2.39) / 2)), frame = { left: 0, right: W, top: bar, bottom: H - bar }, turn = Math.max(-1, Math.min(1, ((a.left + a.right) / 2 / W - 0.5) * 2)), flat = `perspective(${W * 1.1}px) rotateY(0deg) rotateX(0deg)`;
  edge.style.opacity = 0;
  await until(() => im.complete && im.naturalWidth, 260);
  if (over) return;
  play('cine', (IN + HOLD) / 1000 / rate);
  const c = photo ? lock(picked(fromEl), part, film) : null;
  if (c) { film.insertBefore(c.n, shade); run(c.n, [{ transform: c.here }, { transform: c.there(1, 0, 0) }], { duration: IN, easing: GO }); run(c.whole, [{ opacity: 1 }, { opacity: 0 }], { duration: IN * 0.16, delay: IN * 0.28 }); run(c.soft, [{ opacity: 1 }, { opacity: 0 }], { duration: IN * 0.2, delay: IN * 0.42, easing: 'ease-in-out' }); }
  const arriving = run(film, [{ clipPath: inset(a, W, H, ra) }, { clipPath: inset(frame, W, H, 0) }], { duration: IN, easing: GO });
  run(edge, [{ ...box(a, ra), opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.8 }, { ...box(frame, 0), opacity: 0 }], { duration: IN, easing: GO });
  run(view, [{ transform: c ? c.view : through(a, p, W, H) }, { transform: move(0, 0, 1) }], { duration: IN, easing: GO });
  run(rig, [{ transform: flat }, { transform: `perspective(${W * 1.1}px) rotateY(${-11 * turn}deg) rotateX(3deg)`, offset: 0.46 }, { transform: flat }], { duration: IN, easing: 'cubic-bezier(.5,0,.3,1)' });
  run(dark, [{ opacity: 0 }, { opacity: 1, offset: 0.7 }, { opacity: 1 }], { duration: IN, easing: 'cubic-bezier(.5,0,.4,1)' });
  run(shade, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: IN * 0.45 });
  const world = fromEl.closest('.home-inner, .tier-bar'); // the page itself comes towards the lens
  let push = null;
  if (world) { const w = world.getBoundingClientRect(); world.style.transformOrigin = `${(a.left + a.right) / 2 - w.left}px ${(a.top + a.bottom) / 2 - w.top}px`; push = run(world, [{ transform: 'none' }, { transform: `scale(${up ? 1.1 : 1.16})` }], { duration: IN, easing: GO }); }
  if (logo) {
    const f = mark.getBoundingClientRect(), t = spot.getBoundingClientRect(), k = f.width / t.width; el('', logo, 'img').src = mark.currentSrc || mark.src;
    Object.assign(logo.style, { width: `${t.width}px`, height: `${t.width}px`, borderRadius: app.badge ? '0' : '24%' }); if (app.badge) logo.firstChild.style.objectFit = 'contain';
    run(logo, [{ transform: `translate(${f.left}px, ${f.top}px) scale(${k})` }, { transform: `translate(${t.left}px, ${t.top}px) scale(1)` }], { duration: IN + 120, easing: 'cubic-bezier(.66,0,.12,1)' });
  }
  run(big, [{ transform: 'translateY(112%)' }, { transform: 'none' }], { duration: 820, delay: IN * 0.62, easing: REST });
  run(small, [{ transform: 'translateY(115%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 760, delay: IN * 0.62 + 130, easing: REST });
  run(sweep, [{ transform: 'translateX(-120%) skewX(-16deg)' }, { transform: 'translateX(340%) skewX(-16deg)' }], { duration: 1500, delay: IN * 0.5, easing: 'cubic-bezier(.4,.1,.5,1)' });
  await arriving.finished.catch(() => {}); if (over) return;
  push?.cancel();

  // ----- held: behind the picture the page moves to the app -----
  const go = () => window.scrollTo({ top: landAt(target), behavior: 'instant' }); go();
  const held = run(view, [{ transform: move(0, 0, 1) }, { transform: move(zoomed[1], zoomed[2], Z) }], { duration: HOLD, easing: 'cubic-bezier(.35,0,.65,1)' });
  const holder = target.querySelector('[data-fly-pic]') || target;
  await held.finished.catch(() => {});
  await until(() => { const i = picked(holder); return i?.complete && i.naturalWidth; }, 700);
  if (over) return;
  go();

  // ----- out: the room comes to rest in the card's own picture -----
  const d = holder.getBoundingClientRect(), rd = radius(holder), dest = picked(holder), o = { duration: OUT, easing: GO };
  const e = dest ? lock(dest, part, film) : null;
  if (e) {
    film.insertBefore(e.n, shade); run(e.n, [{ transform: e.there(...zoomed) }, { transform: e.here }], o); run(e.soft, [{ opacity: 0 }, { opacity: 1 }], { duration: OUT * 0.2, delay: OUT * 0.36, easing: 'ease-in-out' }); run(e.whole, [{ opacity: 0 }, { opacity: 1 }], { duration: OUT * 0.16, delay: OUT * 0.56 });
    if (lampAt) { const wall = el('cine-plate', film); film.insertBefore(wall, e.n); Object.assign(wall.style, { inset: '0', background: getComputedStyle(holder).backgroundColor }); run(wall, [{ opacity: 0 }, { opacity: 1 }], { duration: OUT * 0.4, delay: OUT * 0.4 }); }
  }
  const landing = run(film, [{ clipPath: inset(frame, W, H, 0) }, { clipPath: inset(d, W, H, rd) }], o), side = Math.max(-1, Math.min(1, ((d.left + d.right) / 2 / W - 0.5) * 2));
  run(edge, [{ ...box(frame, 0), opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.85 }, { ...box(d, rd), opacity: 0 }], o);
  run(view, [{ transform: move(zoomed[1], zoomed[2], Z) }, { transform: e ? e.view : through(d, p, W, H) }], o);
  run(rig, [{ transform: flat }, { transform: `perspective(${W * 1.1}px) rotateY(${8 * side}deg) rotateX(-2deg)`, offset: 0.42 }, { transform: flat }], { duration: OUT, easing: 'cubic-bezier(.5,0,.3,1)' });
  run(dark, [{ opacity: 1 }, { opacity: 0 }], { duration: OUT * 0.8, delay: OUT * 0.16, easing: 'ease-in-out' });
  run(shade, [{ opacity: 1 }, { opacity: 0 }], { duration: OUT * 0.55 });
  run(big, [{ transform: 'none' }, { transform: 'translateY(-112%)' }], { duration: 380, easing: LEAVE });
  run(small, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-115%)', opacity: 0 }], { duration: 320, easing: LEAVE });
  const seat = target.querySelector('[data-fly-dest]');
  if (logo && seat) {
    const t = spot.getBoundingClientRect(), g = seat.getBoundingClientRect();
    run(logo, [{ transform: `translate(${t.left}px, ${t.top}px) scale(1)` }, { transform: `translate(${g.left}px, ${g.top}px) scale(${g.width / t.width})` }], { duration: OUT, easing: 'cubic-bezier(.66,0,.12,1)' });
  } else if (logo) run(logo, [{ opacity: 1 }, { opacity: 0 }], { duration: 320 });
  // the card's words take their places as the light comes up
  const words = [...target.querySelectorAll('.biz-app-body > *, .pc-lead, .pc-feats, .pc-actions')];
  words.forEach((n, i) => run(n, [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 820, delay: OUT * 0.5 + i * 70, easing: REST, fill: 'backwards' }));
  setTimeout(() => play('settle'), (OUT * 0.72) / rate);
  await landing.finished.catch(() => {}); if (over) return;
  settle(target);
  await run(stage, [{ opacity: 1 }, { opacity: 0 }], { duration: 160 }).finished.catch(() => {});
  if (over) return;
  // the words may still be rising: let them finish on their own, and take the rest away
  words.forEach((n) => n.getAnimations().forEach((x) => runs.delete(x)));
  end();
}
