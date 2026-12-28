// The story's scroll engine. One number, T, runs from 0 to END as the page scrolls; every layer reads it.
// The counter's paper is a real element that travels: it comes up as a bill, shrinks to a slip, and the slip moves to
// the customer's phone, into Manager, and at last into the lamp (Magizhchi PA).

import { makeOpening } from './opening';
import { oneByOne } from './steps';
import { cinemaWorks, makeCinema } from './cinema';
import { TRADES as LIST } from './data';

export const END = 10.6;
const VH_PER_UNIT = 0.8;
// The trades: T moves only a little between two of them, but the page scrolls a whole screen for each, so one scroll
// always shows one app. toT and toS change between the page's scroll and the story's T.
// Together they always take 2.16 of T, however many there are, so the paper after them keeps its place.
const TRADES = LIST.length, REST = 1.25, GAP = 2.16 / (TRADES - 1), LAST = REST + (TRADES - 1) * GAP;
const SCREEN = 1 / VH_PER_UNIT; // one screen of scrolling
const EXTRA = (TRADES - 1) * (SCREEN - GAP);
const toT = (s) => (s <= REST ? s : s < REST + (TRADES - 1) * SCREEN ? REST + ((s - REST) / SCREEN) * GAP : s - EXTRA);
const toS = (t) => (t <= REST ? t : t < LAST ? REST + ((t - REST) / GAP) * SCREEN : t + EXTRA);
export const CHAPTERS = { apps: REST, suite: 8.5, pa: 10.3 };

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const out = (x) => 1 - (1 - x) ** 3;
const lerp = (a, b, k) => a + (b - a) * k;
const show = (t, a, b, c, d) => Math.min(seg(t, a, b), 1 - seg(t, c, d));

export function startStory(root, onTrade, skip) {
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const stage = $('.jr-stage');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = {
    dawn: $('.jr-dawn'), heroshade: $('.jr-heroshade'), hero: $('.jr-hero'), inside: $('.jr-inside'),
    trades: $('.jr-trades'), wheel: $('.jr-wheel ul'),
    paper: $('.jr-paperfield'), bill: $('.jr-bill'), slot: $('.jr-billslot'), slip: $('.jr-slip'),
    msg: $('.jr-msgfield'), phone: $('.jr-phone'), bubble: $('.jr-bubble'),
    street: $('.jr-street'), fronts: $('.jr-fronts'), row: $('.jr-row'), tools: $('.jr-tools'),
    night: $('.jr-night'), lamp: $('.jr-lamp'), glow: $('.jr-glow'), pa: $('.jr-pa'), clock: $('.jr-clock'),
  };
  const opening = makeOpening(root, still);
  const lines = $$('.jr-bill [data-line]');
  const photos = $$('[data-photo]'), names = $$('[data-name]'), minis = $$('[data-mini]');
  const caps = Object.fromEntries($$('.jr-cap').map((n) => [n.dataset.cap, n]));
  // the rooms: pictures are fetched shortly before their turn; on a computer a canvas over them moves the camera
  const wake = (n) => n?.parentNode.querySelectorAll('[data-set]').forEach((s) => { if (!s.srcset) s.srcset = s.dataset.set; });
  const film = (layer, focus) => {
    const pics = [...layer.querySelectorAll('.jr-pic img')];
    const c = cinemaWorks() ? makeCinema(layer.querySelector('.jr-cinema'), pics, pics.map((n) => n.dataset.depth), focus) : null;
    return { pics, show: c ? c.show : () => {}, stop: c ? c.stop : () => {} };
  };
  const films = { trades: film(el.trades), paper: film(el.paper, [0.5, 0.5]), msg: film(el.msg), street: film(el.street, [0.5, 0.5]), night: film(el.night, [0.26, 0.56]) };
  const fronts = $$('[data-front]');
  const stops = {};
  const pt = {};
  let told = '', ready = -1;

  const measure = () => {
    root.style.height = `${((END + EXTRA) * VH_PER_UNIT + 1) * 100}svh`;
    stage.classList.add('is-measuring');
    const o = stage.getBoundingClientRect();
    const box = (n) => { const r = n.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }; };
    pt.slot = box(el.slot);
    $$('[data-stop]').forEach((n) => { stops[n.dataset.stop] = box(n); });
    pt.bw = el.bill.offsetWidth; pt.bh = el.bill.offsetHeight;
    pt.lamp = box(el.lamp);
    pt.pan = Math.max(0, el.row.scrollWidth - el.fronts.clientWidth);
    pt.nameTop = names.map((n) => n.offsetTop);
    stage.classList.remove('is-measuring');
    pt.w = o.width; pt.h = o.height; pt.r = Math.hypot(o.width, o.height);
    pt.wide = o.width > 820;
    opening.layout(o.width, o.height);
  };

  const vis = (n, o) => { n.style.opacity = o.toFixed(3); n.style.visibility = o > 0.004 ? 'visible' : 'hidden'; };
  const cap = (n, t, a, b, c, d) => {
    const o = show(t, a, b, c, d);
    vis(n, o);
    n.style.transform = still ? 'none' : `translateY(${((1 - out(seg(t, a, b))) * 46 - seg(t, c, d) * 40).toFixed(1)}px)`;
    n.style.pointerEvents = o > 0.6 ? 'auto' : 'none';
  };

  const draw = (t) => {
    // 6:00 AM: the camera steps back into the shop, then turns to the counter
    const here = 1 - seg(t, 0.96, 0.98);
    vis(el.dawn, here);
    if (here > 0) opening.draw(t);
    el.heroshade.style.opacity = (1 - seg(t, 0.06, 0.4)).toFixed(3);
    vis(el.inside, Math.min(seg(t, 0.66, 0.9), 1 - seg(t, 3.95, 4)));
    vis(el.hero, 1 - seg(t, 0.08, 0.42));
    el.hero.style.transform = `translateY(${-seg(t, 0, 0.42) * 60}px)`;
    el.hero.style.pointerEvents = t < 0.25 ? 'auto' : 'none';

    // 9:30 AM: any trade at the counter; each photograph rolls up over the last one
    vis(el.trades, Math.min(seg(t, 0.84, 1.08), 1 - seg(t, 3.95, 4)));
    el.trades.style.transform = still ? 'none' : `scale(${lerp(1.18, 1, out(seg(t, 0.74, REST))).toFixed(4)})`;
    let at = 0;
    if (t > 2.6) wake(films.paper.pics[0]);
    if (t > 3.6) wake(films.msg.pics[0]);
    if (t > 5) { wake(films.street.pics[0]); fronts.forEach(wake); }
    if (t > 7) wake(films.night.pics[0]);
    photos.forEach((n, i) => {
      const k = i === 0 ? 1 : ease(seg(t, REST + (i - 0.92) * GAP, REST + (i - 0.08) * GAP));
      n.style.clipPath = k >= 1 ? 'none' : `inset(${((1 - k) * 100).toFixed(2)}% 0 0 0)`;
      n.style.visibility = k > 0 ? 'inherit' : 'hidden';
      at += i === 0 ? 0 : k;
    });
    // have the next rooms fetched and unpacked before their turn, so none of them catches
    if (Math.round(at) !== ready) {
      ready = Math.round(at);
      [ready, ready + 1, ready + 2, ready - 1].forEach((i) => { if (photos[i]) { wake(photos[i]); photos[i].decode().catch(() => {}); } });
    }
    const lo = Math.floor(at), hi = Math.min(names.length - 1, lo + 1);
    films.trades.show(lo, at - lo, t > 0.86 && t < 3.99);
    el.wheel.style.transform = `translateY(${-lerp(pt.nameTop[lo], pt.nameTop[hi], at - lo).toFixed(1)}px)`;
    names.forEach((n, i) => { n.style.opacity = (i < at - 0.6 ? 0 : i <= at + 0.5 ? 1 : 0.42).toFixed(2); n.classList.toggle('is-now', Math.abs(i - at) <= 0.5); });
    cap(caps.trades, t, 1, 1.2, 3.6, 3.75);

    // the paper
    vis(el.paper, t > 3.55 && t < 5.95 ? 1 : 0);
    films.paper.show(0, 0, t > 3.55 && t < 5.95);
    el.paper.style.transform = `translateY(${((1 - ease(seg(t, 3.55, 3.95))) * 100).toFixed(2)}%)`;
    const now = t < 4.8 ? 'finance' : t < 5.2 ? 'parking' : 'pawn';
    if (now !== told) { told = now; onTrade(now); }
    const M = stops.msg, B0 = stops.manager;
    const pan = pt.pan * ease(seg(t, 7.35, 8.4));
    const B = { ...B0, x: B0.x - pan };
    const rise = out(seg(t, 3.65, 4.1)), fold = ease(seg(t, 5.62, 6.05));
    const s = pt.slot;
    const full = { x: s.x + s.w / 2, y: s.y + s.h / 2 }, land = { x: M.x + M.w / 2, y: M.y + M.h / 2 };
    const fit = Math.min(1, s.w / pt.bw, s.h / pt.bh);
    const x = lerp(full.x, land.x, fold), y = lerp(lerp(pt.h * 1.6, full.y, rise), land.y, fold);
    const k = lerp(fit, M.w / pt.bw, fold), rot = lerp(lerp(-16, -2.2, rise), 0, fold);
    vis(el.bill, Math.min(seg(t, 3.65, 3.66), 1 - seg(fold, 0.62, 0.86)));
    el.bill.style.transform = `translate(${(x - pt.bw / 2).toFixed(1)}px, ${(y - pt.bh / 2).toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${k.toFixed(4)}, ${(k * lerp(1, 0.6, fold)).toFixed(4)})`;
    const w = seg(t, 3.9, 4.45) * (lines.length + 0.6);
    lines.forEach((n, i) => { n.style.clipPath = `inset(-20% ${((1 - out(clamp(w - i))) * 100).toFixed(1)}% -20% 0)`; });
    cap(caps.bill, t, 3.9, 4.12, 5.5, 5.66);

    // the customer's phone
    const up = ease(seg(t, 5.55, 5.92));
    vis(el.msg, up > 0 && t < 7.2 ? 1 : 0);
    films.msg.show(0, 0, up > 0 && t < 7.2);
    el.msg.style.transform = `translateY(${((1 - up) * 100).toFixed(2)}%)`;
    vis(el.phone, t > 5.6 && t < 7.2 ? 1 : 0);
    el.phone.style.transform = still ? 'none' : `translateY(${((1 - out(seg(t, 5.6, 6.05))) * 90 + ease(seg(t, 6.78, 7.12)) * 40).toFixed(1)}vh)`;
    const bb = seg(t, 6.05, 6.2);
    vis(el.bubble, bb);
    el.bubble.style.transform = `scale(${lerp(0.7, 1, out(bb)).toFixed(3)})`;
    cap(caps.next, t, 5.95, 6.15, 6.62, 6.78);

    // 4:00 PM: the Suite, a street of shops whose shutters go up one after another
    const st = ease(seg(t, 6.75, 7.12));
    vis(el.street, st > 0 && t < 9.2 ? 1 : 0);
    films.street.show(0, 0, st > 0 && t < 9.2);
    el.street.style.transform = `translateY(${((1 - st) * 100).toFixed(2)}%)`;
    vis(el.fronts, st > 0 && t < 9.2 ? 1 : 0);
    el.fronts.style.transform = `translateY(${((1 - st) * 100).toFixed(2)}vh)`;
    el.row.style.transform = `translateX(${(-pan).toFixed(1)}px)`;
    minis.forEach((n, i) => { n.style.transform = `translateY(${(-ease(seg(t, 7.1 + i * 0.2, 7.42 + i * 0.2)) * 101).toFixed(2)}%)`; });
    vis(el.tools, show(t, 8.05, 8.25, 9.1, 9.2));
    el.tools.style.transform = `translateY(${((1 - out(seg(t, 8.05, 8.3))) * 50).toFixed(1)}px)`;
    cap(caps.suite, t, 6.98, 7.2, 9.1, 9.2);

    // the slip: bill -> phone -> Manager -> the lamp. Only pawn bills are counted in Manager and PA today (pawn.bill.opened),
    // so the slips of the other trades stay with the customer. Turn this on per trade when its own link goes live.
    const stays = root.dataset.trade !== 'pawn';
    const L = { x: pt.w / 2 - 100, y: pt.h * 0.62, w: 200, h: 40 };
    const mix = (a, z, q) => ({ x: lerp(a.x, z.x, q), y: lerp(a.y, z.y, q), w: lerp(a.w, z.w, q), h: lerp(a.h, z.h, q) });
    let r = M, arc = 0;
    if (t > 6.7) { const q = ease(seg(t, 6.82, 7.95)); r = mix(M, B, q); arc = Math.sin(q * Math.PI); }
    const wishQ = ease(seg(t, 8.72, 9.16));
    if (t > 8.7) { r = mix(B, L, wishQ); arc = Math.sin(wishQ * Math.PI); }
    vis(el.slip, Math.min(seg(fold, 0.62, 0.86), 1 - seg(t, 9.08, 9.18), stays ? 1 - seg(t, 6.75, 6.9) : 1));
    el.slip.style.width = `${r.w.toFixed(1)}px`; el.slip.style.height = `${r.h.toFixed(1)}px`;
    el.slip.style.transform = `translate(${r.x.toFixed(1)}px, ${(r.y - arc * 50).toFixed(1)}px) rotate(${(arc * -5).toFixed(2)}deg) scale(${((1 + arc * 0.14) * lerp(1, 0.5, wishQ)).toFixed(3)})`;
    el.slip.classList.toggle('is-flying', arc > 0.02);

    // 8:30 PM: Magizhchi PA. The night opens like a ripple from the middle, the lamp takes the slip, then steps aside.
    const ring = ease(seg(t, 8.7, 9.12));
    vis(el.night, ring > 0 ? 1 : 0);
    films.night.show(0, 0, ring > 0);
    el.night.style.clipPath = ring >= 1 ? 'none' : `circle(${(ring * pt.r * 0.62).toFixed(0)}px at 50% 55%)`;
    const lit = seg(t, 9.08, 9.3), aside = ease(seg(t, 9.36, 9.8));
    vis(el.lamp, seg(t, 8.84, 9.06));
    const grow = lerp(0.62, 1, out(seg(t, 8.84, 9.3)));
    const cx = pt.w / 2 - (pt.lamp.x + pt.lamp.w / 2), cy = pt.h / 2 - (pt.lamp.y + pt.lamp.h / 2);
    el.lamp.style.transform = still ? 'none' : `translate(${(cx * (1 - aside)).toFixed(1)}px, ${(cy * (1 - aside)).toFixed(1)}px) scale(${(grow * lerp(pt.wide ? 1.12 : 1.5, 1, aside)).toFixed(4)})`;
    el.lamp.style.filter = `brightness(${lerp(0.45, 1.06, lit).toFixed(3)})`;
    el.glow.style.opacity = lit.toFixed(3);
    el.glow.style.transform = `translate(${(-cx * aside).toFixed(1)}px, ${(-cy * aside).toFixed(1)}px)`;
    cap(el.pa, t, 9.62, 9.85, 99, 100);

    const c = t < 0.8 ? 0 : t < 5.75 ? 1 : t < 6.95 ? 2 : t < 8.95 ? 3 : 4;
    if (el.clock.dataset.now !== String(c)) el.clock.dataset.now = String(c);
  };

  let cur = 0, raf = 0;
  // measured against the stage, not the window: a phone's window changes height when its address bar hides
  const unit = () => stage.offsetHeight * VH_PER_UNIT;
  const target = () => clamp(toT(-root.getBoundingClientRect().top / unit()), 0, END);
  const step = () => {
    raf = 0;
    const to = target();
    cur = still || Math.abs(to - cur) < 0.0015 ? to : cur + (to - cur) * 0.16;
    draw(cur);
    if (cur !== to) raf = requestAnimationFrame(step);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
  const again = () => { measure(); cur = target(); draw(cur); };
  again();
  // another trade or language changes the paper's height: measure again
  const ro = new ResizeObserver(() => { if (el.bill.offsetHeight !== pt.bh) { measure(); draw(cur); } });
  ro.observe(el.bill);
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', again);
  const steps = oneByOne(root, { still, count: TRADES, at: (i) => root.offsetTop + (REST + i * SCREEN) * unit() });
  if (!skip && !root.classList.contains('is-film')) opening.close();
  document.fonts?.ready.then(again);
  return {
    play: opening.play,
    film: opening.film,
    // straight to a chapter, without running past everything in between
    go: (t) => {
      steps.halt();
      window.scrollTo({ top: root.offsetTop + toS(t) * unit(), behavior: 'instant' });
      cur = target(); draw(cur);
      if (!still) stage.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
    },
    stop: () => { opening.stop(); Object.values(films).forEach((f) => f.stop()); steps.stop(); ro.disconnect(); window.removeEventListener('scroll', kick); window.removeEventListener('resize', again); if (raf) cancelAnimationFrame(raf); },
  };
}
