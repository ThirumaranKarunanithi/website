import { useEffect, useRef, useState } from 'react';

// True once the element comes within `margin` px of the screen; it then stays true. Used to load pictures only
// when they are about to be seen. The browser's own lazy loading and its visibility observer can both miss an
// element after a long jump down the page (a menu link, the scrollbar) while pictures above are still loading,
// and the picture then never loads. So one shared scroll check backs them up.

const watchers = new Set();
let raf = 0;
const run = () => {
  raf = 0;
  const vh = window.innerHeight;
  for (const w of [...watchers]) {
    const r = w.el.getBoundingClientRect();
    if (r.bottom > -w.margin && r.top < vh + w.margin && (r.width || r.height)) { watchers.delete(w); w.done(); }
  }
};
const schedule = () => { if (!raf) raf = requestAnimationFrame(run); };
let wired = false;
const wire = () => {
  if (wired || typeof window === 'undefined') return;
  wired = true;
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
};

export function useNear(margin = 800) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return undefined;
    wire();
    const w = { el, margin, done: () => setNear(true) };
    watchers.add(w);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) schedule(); }, { rootMargin: `${margin}px 0px` });
    io.observe(el);
    schedule();
    const late = setTimeout(schedule, 1500); // after layout settles (fonts, pictures above)
    return () => { watchers.delete(w); io.disconnect(); clearTimeout(late); };
  }, [margin, near]);
  return [ref, near];
}
