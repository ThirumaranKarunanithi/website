import { useState, useEffect, useRef } from 'react';

// True once the element has been on screen. The observer is the main signal; a scroll check backs it up, because
// after a long jump (a menu link, dragging the scrollbar) while pictures above are still loading, the observer can
// miss the moment and the section would stay hidden. A threshold is a share of the element, so for a section
// taller than the screen it is capped to what the screen can show.
export function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return undefined;
    let done = false, raf = 0;
    const show = () => { if (!done) { done = true; setInView(true); } };
    const check = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const seen = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      if (seen > 0 && seen >= Math.min(r.height * threshold, vh * 0.25)) show();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) onScroll(); }, { threshold: [0, threshold] });
    observer.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [threshold, inView]);

  return [ref, inView];
}
