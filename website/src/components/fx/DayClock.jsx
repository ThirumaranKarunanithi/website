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

  useEffect(() => {
    let io = null;
    const start = () => {
      const secs = [...document.querySelectorAll('[data-chapter-time]')];
      if (!secs.length) return;
      io = new IntersectionObserver((entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!hit) return;
        const d = hit.target.dataset;
        setCh({ time: d.chapterTime, title: d.chapterTitle, hour: parseFloat(d.chapterHour) });
      }, { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.01] });
      secs.forEach((s) => io.observe(s));
    };
    const t = setTimeout(start, 120); // the sections write their chapter after this mounts
    return () => { clearTimeout(t); io?.disconnect(); };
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
