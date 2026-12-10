import { useEffect, useRef, useState } from 'react';
import './fx.css';

// The page is one entrepreneur's working day, dawn to night. Each section is a chapter: a real photograph of that
// moment behind it (slow camera drift, moving a little with the pointer), sunlight through the window and dust in
// the air, washed in the light of that hour so the words stay easy to read. The chapter's time and title are
// written on the section, and the day clock (DayClock.jsx) follows them as you scroll.

export const MOODS = {
  dawn:   { wash: '255,246,234', a: '#FFD3A3', b: '#FFE4CC', light: '255,214,170', dust: '246,170,96',  vig: '120,60,20' },
  morning:{ wash: '255,250,242', a: '#FFE2B8', b: '#FFF0DC', light: '255,226,180', dust: '232,160,60',  vig: '120,70,10' },
  noon:   { wash: '249,248,255', a: '#E3DCFF', b: '#DDEEFF', light: '235,240,255', dust: '140,120,240', vig: '50,30,110' },
  afternoon:{ wash: '240,248,255', a: '#CBE9FF', b: '#FFF1D6', light: '255,236,200', dust: '90,160,230', vig: '20,60,110' },
  sunset: { wash: '255,246,240', a: '#FFC9A8', b: '#FFD9E4', light: '255,186,130', dust: '244,120,80',  vig: '120,40,20' },
  dusk:   { wash: '246,246,255', a: '#D5D8FF', b: '#FFE2CC', light: '200,205,255', dust: '120,130,240', vig: '30,30,90' },
  growth: { wash: '251,146,60',  a: '#FDBA74', b: '#F4632A', light: '255,244,220', dust: '255,250,236', vig: '90,30,0' },
  partner:{ wash: '255,246,236', a: '#FFD6B2', b: '#DCF2E8', light: '255,220,180', dust: '244,120,40',  vig: '110,50,10' },
};

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useDust(canvasRef, mood) {
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return undefined;
    const ctx = cv.getContext('2d');
    const m = MOODS[mood] || MOODS.dawn;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, parts = [], raf = 0, visible = false, last = 0;

    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const sg = sprite.getContext('2d');
    const g = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, `rgba(${m.dust},1)`);
    g.addColorStop(0.35, `rgba(${m.dust},.45)`);
    g.addColorStop(1, `rgba(${m.dust},0)`);
    sg.fillStyle = g; sg.fillRect(0, 0, 64, 64);

    const seed = () => {
      const small = w < 700;
      const n = Math.round(Math.min(small ? 24 : 56, (w * h) / (small ? 18000 : 22000)));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, z: Math.random(),
        r: Math.random() < 0.1 ? 10 + Math.random() * 20 : 1 + Math.random() * 2.6,
        vy: 0.06 + Math.random() * 0.2, ph: Math.random() * Math.PI * 2, tw: 0.4 + Math.random() * 0.8,
      }));
    };
    const size = () => {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };
    const draw = (t) => {
      const st = document.documentElement.style;
      const mx = parseFloat(st.getPropertyValue('--mx')) || 0;
      const my = parseFloat(st.getPropertyValue('--my')) || 0;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        const depth = 0.35 + p.z * 0.65;
        const x = p.x + mx * 26 * depth + Math.sin(t / 2600 + p.ph) * 10 * depth;
        const y = p.y + my * 18 * depth;
        const big = p.r > 8;
        const a = (big ? 0.08 : 0.5) * depth * (0.6 + 0.4 * Math.sin((t / 900) * p.tw + p.ph));
        const s = p.r * 2 * depth * (big ? 1 : 2.2);
        ctx.globalAlpha = Math.max(0, a);
        ctx.drawImage(sprite, x - s / 2, y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };
    const tick = (t) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(50, t - (last || t)); last = t;
      for (const p of parts) {
        p.y -= p.vy * dt * 0.06 * (0.4 + p.z);
        if (p.y < -40) { p.y = h + 40; p.x = Math.random() * w; }
      }
      draw(t);
      raf = requestAnimationFrame(tick);
    };
    size();
    if (reduced()) { draw(0); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      if (visible && !raf) { last = 0; raf = requestAnimationFrame(tick); }
    }, { rootMargin: '120px' });
    io.observe(cv);
    const ro = new ResizeObserver(() => size());
    ro.observe(cv);
    return () => { io.disconnect(); ro.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [canvasRef, mood]);
}

/**
 * @param scene   the chapter photograph
 * @param focus   object-position of the photograph
 * @param chapter { time, hour, title }: hour (0-24) moves the sun on the day clock
 * @param strength how much of the photograph shows through the wash (0..1)
 * @param flare   a sun flare (the dawn chapter)
 */
export default function Backdrop({ mood = 'dawn', scene, focus = '50% 50%', chapter, strength = 0.42, flare = false, beams = true }) {
  const m = MOODS[mood] || MOODS.dawn;
  const root = useRef(null);
  const canvas = useRef(null);
  const [near, setNear] = useState(false);
  useDust(canvas, mood);

  useEffect(() => { // fetch the photograph only when its chapter comes near
    const el = root.current;
    if (!el || !scene) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '900px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [scene]);

  useEffect(() => { // tell the day clock which chapter this section is
    const sec = root.current?.parentElement;
    if (!sec || !chapter) return;
    sec.dataset.chapterTime = chapter.time;
    sec.dataset.chapterTitle = chapter.title;
    sec.dataset.chapterHour = String(chapter.hour);
  }, [chapter]);

  const vars = {
    '--bd-wash': m.wash, '--bd-a': m.a, '--bd-b': m.b, '--bd-light': m.light, '--bd-vig': m.vig,
    '--bd-show': strength,
  };
  return (
    <div ref={root} className={`bd bd-${mood}`} style={vars} aria-hidden="true">
      {scene && (
        <div className="bd-scene">
          {near && <img className="bd-scene-img" src={scene} alt="" style={{ objectPosition: focus }} decoding="async" />}
        </div>
      )}
      <div className="bd-wash" />
      <div className="bd-fields"><i className="bd-f bd-f1" /><i className="bd-f bd-f2" /></div>
      {beams && <div className="bd-beams"><i className="bd-beam b1" /><i className="bd-beam b2" /><i className="bd-beam b3" /></div>}
      <canvas ref={canvas} className="bd-dust" />
      {flare && (
        <div className="bd-flare">
          <i className="bd-flare-ghost g3" /><i className="bd-flare-ghost g1" /><i className="bd-flare-ghost g2" />
          <i className="bd-flare-streak" /><i className="bd-flare-core" />
        </div>
      )}
      <div className="bd-vignette" />
      {chapter && (
        <div className="bd-chapter">
          <span className="bd-chapter-time">{chapter.time}</span>
          <span className="bd-chapter-title">{chapter.title}</span>
        </div>
      )}
    </div>
  );
}
