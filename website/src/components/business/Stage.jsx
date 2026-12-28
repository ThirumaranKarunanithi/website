import { useEffect, useRef, useState } from 'react';
import { useNear } from '../../hooks/useNear';

// A real photograph (or, without one, a small lit room for one object): a warm key light from above, slow light rays, dust drifting up, the object
// floating and tipping towards the pointer, its reflection on a polished floor, a teal-and-orange grade, a
// vignette and a trace of film grain. Animations pause when the stage is off screen.

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const DUST = Array.from({ length: 12 }, (_, i) => ({
  x: (i * 41.7) % 100,
  size: 1.5 + (i % 3),
  dur: 7 + (i % 5) * 1.6,
  delay: -((i * 1.9) % 9),
  drift: ((i % 5) - 2) * 10,
}));

export default function Stage({ children, photo, photoSet, focus = '50% 50%', light = '#FFB04A', room = '#2A1206', label, tall = false, tilt = true, dest = false }) {
  const ref = useRef(null);
  const [rot, setRot] = useState({ rx: 0, ry: 0 });
  const [live, setLive] = useState(false);
  const [nearRef, near] = useNear(900);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: '120px' });
    io.observe(el);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!tilt || reduced) return () => io.disconnect();
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      setRot({ rx: Math.max(-12, Math.min(12, -y * 24)), ry: Math.max(-16, Math.min(16, x * 32)) });
    };
    const leave = () => setRot({ rx: 0, ry: 0 });
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    return () => {
      io.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [tilt]);

  return (
    <div
      ref={ref}
      className={`stage${photo ? ' stage-is-photo' : ''}${live ? ' is-live' : ''}${tall ? ' stage-tall' : ''}`}
      role="img"
      data-fly-pic={dest ? '' : undefined}
      aria-label={label}
      style={{ '--light': light, '--room': room }}
    >
      {photo ? (
        <>
          <div ref={nearRef} className="stage-photo" style={{ transform: `translate3d(${rot.ry * 0.9}px, ${-rot.rx * 0.9}px, 0) scale(1.1)` }}>
            {near && <img className="stage-kb" src={photo} srcSet={photoSet} sizes={photoSet ? '(max-width: 1024px) 96vw, 640px' : undefined} alt="" decoding="async" style={{ objectPosition: focus }} />}
          </div>
          <div className="stage-leak" />
          <div className="stage-sweep" />
        </>
      ) : (
        <>
          <div className="stage-rays" />
          <div className="stage-pool" />
        </>
      )}
      {DUST.map((d, i) => (
        <span
          key={i}
          className="stage-dust"
          style={{ left: `${d.x}%`, width: d.size, height: d.size, '--dx': `${d.drift}px`, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }}
        />
      ))}
      {!photo && (
        <>
          <div className="stage-floor" />
          <div className="stage-object" style={{ transform: `rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)` }}>
            <div className="stage-real">{children}</div>
            <div className="stage-mirror" aria-hidden="true">{children}</div>
          </div>
        </>
      )}
      <div className="stage-grade" />
      <div className="stage-vignette" />
      <div className="stage-grain" style={{ backgroundImage: GRAIN }} />
    </div>
  );
}
