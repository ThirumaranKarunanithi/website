// Interface sounds, made in the browser with Web Audio (no sound files to download).
// Glass ticks on hover, a soft tap on press, a low swell when the camera goes into an app's room, and a
// soft chord when it comes to rest. A short generated room reverb gives them air. On by default, muted with the bar
// switch (remembered). Browsers only allow sound after the visitor's first tap or key, so nothing plays before.

const KEY = 'mz-sound';
let ctx = null, master = null, wet = null, unlocked = false;
let enabled = (() => { try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; } })();
const subs = new Set();

export const soundOn = () => enabled;
export const onSoundChange = (fn) => { subs.add(fn); return () => subs.delete(fn); };
export function setSound(on) {
  enabled = on;
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* private mode */ }
  subs.forEach((f) => f(on));
  if (on) { unlock(); setTimeout(() => play('toggle'), 30); }
}

function build() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 3;
  master = ctx.createGain(); master.gain.value = 0.55;
  master.connect(comp); comp.connect(ctx.destination);
  // a small bright room: decaying stereo noise as the impulse
  const len = Math.round(ctx.sampleRate * 1.4);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
  }
  const verb = ctx.createConvolver(); verb.buffer = ir;
  wet = ctx.createGain(); wet.gain.value = 0.28;
  wet.connect(verb); verb.connect(master);
  return true;
}

export function unlock() {
  if (!enabled) return;
  if (!ctx && !build()) return;
  if (ctx.state === 'suspended') ctx.resume();
  unlocked = true;
}

const out = (g, verbAmt = 1) => { g.connect(master); if (verbAmt) { const s = ctx.createGain(); s.gain.value = verbAmt; g.connect(s); s.connect(wet); } };

function tone(freq, { type = 'sine', at = 0, gain = 0.05, attack = 0.004, decay = 0.3, glide = 0, verb = 1, pan = 0 } = {}) {
  const t = ctx.currentTime + at;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(freq * glide, t + decay);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  let node = g;
  if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
  o.connect(g); out(node, verb);
  o.start(t); o.stop(t + attack + decay + 0.05);
}

function noise(dur) {
  const b = ctx.createBuffer(1, Math.round(ctx.sampleRate * dur), ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(); s.buffer = b; return s;
}

const SOUNDS = {
  tick() { // a fingertip on glass
    tone(2900, { gain: 0.022, decay: 0.05, verb: 0.4 });
    tone(4350, { type: 'triangle', gain: 0.008, decay: 0.04, verb: 0.3 });
  },
  tap() { // a soft glass tap
    tone(880, { gain: 0.07, decay: 0.22, glide: 0.985 });
    tone(1320, { gain: 0.035, decay: 0.16, at: 0.004 });
  },
  toggle() {
    tone(988, { gain: 0.05, decay: 0.14 });
    tone(1480, { gain: 0.05, decay: 0.22, at: 0.08 });
  },
  whoosh(dur = 0.9) { // air past the ear, left to right
    const t = ctx.currentTime;
    const s = noise(dur + 0.1);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.9;
    f.frequency.setValueAtTime(280, t);
    f.frequency.exponentialRampToValueAtTime(2600, t + dur * 0.55);
    f.frequency.exponentialRampToValueAtTime(700, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + dur * 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = g;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.setValueAtTime(-0.7, t); p.pan.linearRampToValueAtTime(0.7, t + dur);
      g.connect(p); node = p;
    }
    s.connect(f); f.connect(g); out(node, 0.6);
    s.start(t); s.stop(t + dur + 0.1);
    tone(180, { gain: 0.04, attack: dur * 0.45, decay: dur * 0.5, glide: 1.6, verb: 0.3 }); // a rising undertone
  },
  chapter(hour = 12) { // the day moves on: two soft mallet notes, brighter in the morning, lower at night
    const base = 392 * Math.pow(2, (Math.max(5, Math.min(21, hour)) - 13) / 24);
    tone(base, { type: 'triangle', gain: 0.04, decay: 0.7, verb: 1.3, pan: -0.2 });
    tone(base * 1.5, { type: 'sine', gain: 0.035, decay: 0.9, at: 0.12, verb: 1.4, pan: 0.2 });
  },
  cine(dur = 1.8) { // the camera goes in: a low swell under slow air, and a soft open fifth when the room is full
    const t = ctx.currentTime, s = noise(dur + 0.2), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass'; f.Q.value = 0.6; f.frequency.setValueAtTime(160, t); f.frequency.exponentialRampToValueAtTime(1500, t + dur * 0.42); f.frequency.exponentialRampToValueAtTime(220, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.1, t + dur * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); out(g, 0.9); s.start(t); s.stop(t + dur + 0.1);
    tone(55, { gain: 0.13, attack: dur * 0.42, decay: dur * 0.75, verb: 0.5 });
    tone(110, { type: 'triangle', gain: 0.035, attack: dur * 0.42, decay: dur * 0.7, verb: 1 });
    [[220, -0.3], [330, 0.3], [440, 0]].forEach(([fq, pan], i) => tone(fq, { gain: 0.022, attack: 0.35, decay: 1.5, at: dur * 0.42 + i * 0.07, verb: 1.6, pan }));
  },
  settle() { // the room comes to rest
    tone(73, { gain: 0.14, attack: 0.03, decay: 0.55, glide: 0.72, verb: 0.3 });
    [[440, 0.022], [659.3, 0.016], [880, 0.008]].forEach(([fq, gn], i) => tone(fq, { gain: gn, attack: 0.03, decay: 1.5 - i * 0.2, at: 0.04 + i * 0.03, verb: 1.6, pan: i % 2 ? 0.25 : -0.25 }));
  },
  land() { // a bell with a low thump under it
    tone(86, { gain: 0.16, attack: 0.006, decay: 0.32, glide: 0.6, verb: 0 });
    [[1318.5, 0.06], [1975.5, 0.035], [2637, 0.02], [3520 * 1.006, 0.01]].forEach(([fq, gn], i) =>
      tone(fq, { gain: gn, decay: 1.4 - i * 0.2, at: 0.01, verb: 1.2, pan: i % 2 ? 0.25 : -0.25 }));
  },
};

export function play(name, ...args) {
  if (!enabled || !unlocked || !ctx) return;
  if (document.hidden) return;
  try { SOUNDS[name]?.(...args); } catch { /* audio is a nicety */ }
}

// Wire the page: unlock on first gesture, ticks on hover over things you can press, a tap on press.
const HOVER = '.app-ico, .tier-pill, .biz-btn, .biz-tab, .biz-chip, .suite-node, .snd-btn, nav a, .biz-next-item, .price-card';
const PRESS = 'a, button, [role="tab"]';
const FLY = '.app-ico, .tier-pill, .suite-node'; // these play the whoosh themselves

export function wireSounds() {
  const first = () => unlock();
  window.addEventListener('pointerdown', first, { capture: true });
  window.addEventListener('keydown', first, { capture: true });
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  let lastHover = null, lastAt = 0;
  const over = (e) => {
    if (!fine.matches) return;
    const el = e.target.closest?.(HOVER);
    if (!el || el === lastHover) return;
    lastHover = el;
    const now = performance.now();
    if (now - lastAt < 70) return;
    lastAt = now; play('tick');
  };
  const outEl = (e) => { if (lastHover && !lastHover.contains(e.relatedTarget)) lastHover = null; };
  const press = (e) => {
    const el = e.target.closest?.(PRESS);
    if (!el || el.closest(FLY) || el.classList.contains('snd-btn')) return;
    play('tap');
  };
  document.addEventListener('pointerover', over);
  document.addEventListener('pointerout', outEl);
  document.addEventListener('click', press, { capture: true });
  return () => {
    window.removeEventListener('pointerdown', first, { capture: true });
    window.removeEventListener('keydown', first, { capture: true });
    document.removeEventListener('pointerover', over);
    document.removeEventListener('pointerout', outEl);
    document.removeEventListener('click', press, { capture: true });
  };
}
