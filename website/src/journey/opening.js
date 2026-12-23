// The opening shot. The camera stands inside the closed shop; the owner pushes the shutter up from the street, and
// the Krishna temple appears behind. Everything lives in one "world" the size of the shop photograph.
// He holds the handles on the outside, so from in here his hands are behind the steel: what we see is his shoes, his
// knees straightening, his chest, his face, and his arms going up behind the shutter. One photograph, one body,
// bent by the drawing below, so nothing ever jumps from pose to pose.

const K = 1.6; // the world is drawn larger than the photograph so the zoomed-in camera stays sharp
const WORLD = { w: 1536, h: 1024 };
const DOOR = { x: 371, y: 205, w: 794, h: 528 };
const MAN = { x: 546, scale: 0.737, w: 296, h: 745, feet: 735 };
const MAN_TOP = DOOR.y + DOOR.h - MAN.feet * MAN.scale;
const OPEN = MAN_TOP + 60 * MAN.scale; // the shutter stops just below his fists
const KRISHNA = 0.746; // across the doorway

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (x) => x * x * (3 - 2 * x);
const inOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

// The lift, second by second: he takes the weight, pulls to the waist, dips, then one long push overhead.
const SHUT = DOOR.y + DOOR.h, WAIST = MAN_TOP + 430 * MAN.scale;
const LIFT = [[0.45, SHUT], [0.62, SHUT - 7], [1.32, WAIST], [1.52, WAIST - 5], [2.5, OPEN - 6], [2.8, OPEN]];
const BEND = [[0, 1], [0.6, 1], [1.32, 0.42], [1.55, 0.6], [2.3, -0.16], [2.8, 0]]; // how far his knees are bent
const LENGTH = 3.5;
const along = (keys, s) => {
  if (s <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i += 1) if (s < keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], smooth(seg(s, keys[i - 1][0], keys[i][0])));
  return keys[keys.length - 1][1];
};

// Draws his photograph in thin rows. Between hip and shoe the rows close up and the knees move apart; everything
// above the hip comes down with them. The shoes stay where they are.
const HIP = 585, CROTCH = 720, KNEE = 880, SHOE = 1062, MID = 222;
const bell = (y) => (y <= CROTCH || y >= SHOE ? 0 : y < KNEE ? smooth(seg(y, CROTCH, KNEE)) : 1 - smooth(seg(y, KNEE, SHOE)));
const drawMan = (ctx, img, bend) => {
  ctx.clearRect(0, 0, 444, 1118);
  const drop = 62 * bend, legs = SHOE - HIP, squash = (legs - drop) / legs, lean = 3 * bend;
  ctx.drawImage(img, 0, 0, 444, HIP, lean, drop, 444, HIP);
  for (let y = HIP; y < SHOE; y += 4) {
    const h = Math.min(4, SHOE - y), to = SHOE - (SHOE - y) * squash, out = 15 * bend * bell(y), x = lean * (1 - seg(y, HIP, SHOE));
    ctx.drawImage(img, 0, y, MID, h, x - out, to, MID, h * squash + 0.6);
    ctx.drawImage(img, MID, y, MID, h, MID + x + out, to, MID, h * squash + 0.6);
  }
  ctx.drawImage(img, 0, SHOE, 444, 1118 - SHOE, 0, SHOE, 444, 1118 - SHOE);
};

export function makeOpening(root, still) {
  const $ = (s) => root.querySelector(s);
  const cam = $('.jr-cam'), roll = $('.jr-roll'), dim = $('.jr-dim'), spill = $('.jr-spill'), street = $('.jr-streetpic');
  const photo = $('.jr-manpic'), bloom = $('.jr-bloom'), body = $('.jr-man').getContext('2d');
  let bent = null;
  cam.style.width = `${WORLD.w * K}px`; cam.style.height = `${WORLD.h * K}px`;
  let W = 1, H = 1, hero, wide, near, shift = 0, secs = LENGTH, scroll = 0, raf = 0;

  const layout = (w, h) => {
    W = w; H = h;
    const cover = Math.max(W / WORLD.w, H / WORLD.h);
    const tall = W / H < 1.05;
    const s = tall ? Math.max(cover, (0.46 * H) / DOOR.h) : Math.max(cover, (0.955 * H) / DOOR.h);
    const top = tall ? 0.09 * H : 0.075 * H;
    const fits = DOOR.w * s <= W;
    // centre of the picture, in world units
    let cx = fits ? DOOR.x + DOOR.w / 2 : MAN.x + (0.5 - (tall ? 0.23 : 0.24)) * (W / s);
    cx = clamp(cx, W / 2 / s, WORLD.w - W / 2 / s);
    hero = { x: cx, y: Math.max(H / 2 / s, DOOR.y + (H / 2 - top) / s), s, r: 0 };
    // on narrow screens the street slides behind the doorway so Krishna is never cut off
    const seen = (DOOR.x + KRISHNA * DOOR.w - cx) * s + W / 2;
    shift = Math.min(0, (0.76 * W - seen) / s / DOOR.w);
    wide = { x: tall ? clamp(MAN.x + 0.2 * (W / cover), W / 2 / cover, WORLD.w - W / 2 / cover) : WORLD.w / 2, y: WORLD.h / 2, s: cover, r: 0 };
    const ns = cover * 2.1;
    near = { x: Math.max(300, W / 2 / ns), y: 560, s: ns, r: 0 };
  };

  const between = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), s: a.s * (b.s / a.s) ** k, r: lerp(a.r, b.r, k) });

  const draw = () => {
    const bar = along(LIFT, secs), up = (SHUT - bar) / (SHUT - OPEN), bend = along(BEND, secs);
    // loose steel: it shivers a little while it runs
    const speed = Math.min(1, Math.abs(along(LIFT, secs + 0.03) - bar) / 14), shiver = speed * Math.sin(secs * 96);
    roll.style.transform = `translate3d(${(shiver * 0.7).toFixed(2)}px, ${((bar - SHUT) * K + shiver * 1.1).toFixed(2)}px, 0) rotate(${(speed * 0.12 * Math.sin(secs * 31)).toFixed(3)}deg)`;
    if (photo.naturalWidth && bend !== bent) { drawMan(body, photo, bend); bent = bend; }
    bloom.style.opacity = (0.85 * (1 - smooth(seg(secs, 0.9, 3.1)))).toFixed(3); // eyes used to the dark meet the sun
    dim.style.opacity = (0.72 * (1 - up)).toFixed(3);
    spill.style.opacity = (0.2 + 0.8 * up).toFixed(3); spill.style.transform = `scaleY(${lerp(0.12, 1, up).toFixed(3)})`;

    // the camera: low by the shoes, following the hands up, then stepping back to see the temple
    const low = { x: MAN.x + 26, y: 655, s: hero.s * (W < 700 ? 1.35 : 1.75), r: -2.2 };
    low.y = Math.min(low.y, WORLD.h - H / 2 / low.s - 20); low.x = Math.max(low.x, W / 2 / low.s + 30);
    let c = still || secs >= LENGTH ? hero : between(low, hero, inOut(seg(secs, 0.75, LENGTH)));
    if (!still) {
      if (scroll > 0.05) c = between(c, wide, inOut(seg(scroll, 0.05, 0.56)));
      if (scroll > 0.5) c = between(c, near, smooth(seg(scroll, 0.5, 0.96)));
    }
    const s = c.s / K;
    cam.style.transform = `translate3d(${(W / 2).toFixed(1)}px, ${(H / 2).toFixed(1)}px, 0) rotate(${c.r.toFixed(3)}deg) scale(${s.toFixed(5)}) translate3d(${(-c.x * K).toFixed(1)}px, ${(-c.y * K).toFixed(1)}px, 0)`;
    // the street is far away, so it moves less than the doorway does
    const far = { x: clamp((c.x - hero.x) / DOOR.w, -0.05, 0.05), y: clamp((c.y - hero.y) / DOOR.h, -0.05, 0.05) };
    street.style.transform = `translate3d(${((far.x + shift) * DOOR.w * K).toFixed(1)}px, ${(far.y * DOOR.h * K).toFixed(1)}px, 0)`;
  };

  return {
    layout,
    draw: (t) => { scroll = t; draw(); },
    // plays once; `ready` is called when the words may come in
    play: (ready) => {
      const t0 = performance.now(); let told = false;
      secs = 0; draw();
      const tick = (now) => {
        secs = Math.min(LENGTH, Math.max(0, now - t0) / 1000);
        draw();
        if (!told && secs > 2.75) { told = true; ready(); }
        if (secs < LENGTH) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    },
    close: () => { secs = 0; draw(); },
    stop: () => cancelAnimationFrame(raf),
  };
}
