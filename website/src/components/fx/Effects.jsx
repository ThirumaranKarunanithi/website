import { useEffect, useState } from 'react';
import { wireSounds, soundOn, setSound, onSoundChange } from './sound';
import DayClock from './DayClock';
import './fx.css';

// Page-wide effects: the pointer position as --mx / --my on <html> (eased, -1..1) for the parallax, the sounds,
// and the film grain.
export default function Effects() {
  useEffect(() => {
    const unwire = wireSounds();
    const root = document.documentElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (still || !fine) return unwire;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const step = () => {
      x += (tx - x) * 0.07; y += (ty - y) * 0.07;
      root.style.setProperty('--mx', x.toFixed(4));
      root.style.setProperty('--my', y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(step) : 0;
    };
    const move = (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(step);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => { unwire(); window.removeEventListener('pointermove', move); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <><div className="film-grain" aria-hidden="true" /><DayClock /></>;
}

export function SoundToggle({ style }) {
  const [on, setOn] = useState(soundOn());
  useEffect(() => onSoundChange(setOn), []);
  return (
    <button type="button" className="snd-btn" style={style} onClick={() => setSound(!on)}
      aria-pressed={on} aria-label={on ? 'Sound on: turn off' : 'Sound off: turn on'} title={on ? 'Sound on' : 'Sound off'}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none" />
        {on
          ? <><path d="M15.5 9a4 4 0 0 1 0 6" /><path d="M18 6.5a7.5 7.5 0 0 1 0 11" /></>
          : <><path d="M16 9.5l5 5" /><path d="M21 9.5l-5 5" /></>}
      </svg>
    </button>
  );
}
