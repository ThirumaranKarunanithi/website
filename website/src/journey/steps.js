// One scroll, one app. Between the first and the last trade, a turn of the mouse wheel (or a trackpad swipe, or an
// arrow key) moves exactly one trade and then waits. Outside that stretch the page scrolls as usual. Phones do the same
// with CSS scroll snapping (see .jr-snap), because a finger's swipe cannot be held back from here.

const TIME = 640; // one step, ms
const REST = 160; // and a breath before the next one
const smooth = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

export function oneByOne(root, { still, count, at }) {
  let raf = 0, free = 0, last = 0, size = 0;

  const run = (to) => {
    const from = window.scrollY, t0 = performance.now();
    cancelAnimationFrame(raf);
    free = t0 + (still ? 250 : TIME + REST);
    if (still) { window.scrollTo({ top: to, behavior: 'instant' }); return; }
    const tick = (now) => {
      const k = Math.min(1, Math.max(0, now - t0) / TIME);
      window.scrollTo({ top: from + (to - from) * smooth(k), behavior: 'instant' });
      raf = k < 1 ? requestAnimationFrame(tick) : 0;
    };
    raf = requestAnimationFrame(tick);
  };

  // where the next trade is from here, or null when the page should simply scroll
  const next = (dir, reach) => {
    const y = window.scrollY, first = at(0), end = at(count - 1);
    if (dir > 0 ? y > end - 2 || y + reach < first : y < first + 2 || y - reach > end) return null;
    const one = at(1) - first, i = (y - first) / one;
    const to = dir > 0 ? Math.floor(i + 0.05) + 1 : Math.ceil(i - 0.05) - 1;
    return at(Math.min(count - 1, Math.max(0, to)));
  };

  const wheel = (e) => {
    if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const now = performance.now(), d = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1);
    const quiet = now - last > 130, stronger = d > size * 1.4 && d > 12;
    last = now;
    if (now < free) { e.preventDefault(); size = Math.max(size, d); return; }
    const to = next(Math.sign(e.deltaY), d);
    if (to === null) { size = d; return; }
    e.preventDefault();
    // a trackpad keeps sending a fading tail after the fingers lift; a mouse wheel sends equal, large turns
    const mouse = d >= 90 && d >= size * 0.98;
    if (quiet || stronger || mouse) { size = d; run(to); } else size = d;
  };

  const key = (e) => {
    const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
    if (!dir || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('button, a, input, textarea, select, dialog')) return;
    const now = performance.now(), to = next(dir, e.key.startsWith('Arrow') ? 40 : window.innerHeight * 0.9);
    if (now >= free && to === null) return;
    e.preventDefault();
    if (now >= free) run(to);
  };

  root.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('keydown', key);
  return {
    halt: () => { cancelAnimationFrame(raf); free = 0; }, // a menu click wins over a step still running
    stop: () => { cancelAnimationFrame(raf); root.removeEventListener('wheel', wheel); window.removeEventListener('keydown', key); },
  };
}
