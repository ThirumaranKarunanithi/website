import { useEffect, useRef, useState } from 'react';
import { play } from './sound';

// The day clock: a small dial at the side of the screen. As the visitor scrolls, the sun climbs from dawn, crosses
// noon, sets, and the moon comes out, and the dial reads the chapter of the entrepreneur's day they are in.
export default function DayClock() {
  const [ch, setCh] = useState(null);
  const last = useRef(null);
  useEffect(() => {
    if (!ch) return;
    if (last.current && last.current !== ch.time) play('chapter', ch.hour);
    last.current = ch.time;
  }, [ch]);

  useEffect(() => { // on every scroll, the chapter is the section under the middle of the screen
    let raf = 0;
    const pick = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      const sec = [...document.querySelectorAll('[data-chapter-time]')].find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      });
      if (!sec) return;
      const d = sec.dataset;
      setCh((c) => (c && c.time === d.chapterTime ? c : { time: d.chapterTime, title: d.chapterTitle, hour: parseFloat(d.chapterHour) }));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };
    const t = setTimeout(pick, 150); // the sections write their chapter after this mounts
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { clearTimeout(t); if (raf) cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  if (!ch) return null;
  const night = ch.hour >= 19.5 || ch.hour < 5.5;
  const p = Math.min(1, Math.max(0, (ch.hour - 6) / 12.5));          // 6 am left .. 6:30 pm right
  const a = Math.PI * (1 - p);
  const cx = 32 + Math.cos(a) * 24, cy = 34 - Math.sin(a) * 24;
  return (
    <div className={`day-clock${night ? ' is-night' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 64 40" className="dc-dial">
        <path d="M8 34 A24 24 0 0 1 56 34" className="dc-arc" />
        <path d="M4 34.5 H60" className="dc-horizon" />
        {night
          ? <g className="dc-moon" transform="translate(32 13)"><circle r="7" /><circle r="6" cx="3.5" cy="-2" className="dc-moon-cut" /></g>
          : <g className="dc-sun" style={{ transform: `translate(${cx}px, ${cy}px)` }}><circle r="9" className="dc-sun-glow" /><circle r="5" /></g>}
      </svg>
      <div className="dc-text" key={ch.time}>
        <span className="dc-time">{ch.time}</span>
        <span className="dc-title">{ch.title}</span>
      </div>
    </div>
  );
}
