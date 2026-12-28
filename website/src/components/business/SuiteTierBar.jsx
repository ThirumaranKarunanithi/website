import { useRef } from 'react';
import flyTo, { ready } from './flyTo';
import { SUITE_TIERS } from './catalog';
import './business.css';

function Pill({ app }) {
  const ico = useRef(null);
  return (
    <button type="button" className="tier-pill" onPointerEnter={() => ready(app.id)} onClick={() => flyTo(app, ico.current)}>
      <span ref={ico} className="tier-pill-ico">
        {app.logo ? <img src={app.logo} alt="" /> : <span className="app-ico-mono" style={{ '--s': '28px' }}>{app.mono}</span>}
      </span>
      {app.id === 'product-pa' || app.id === 'product-id' || app.id === 'product-db' ? app.name : `Magizhchi ${app.name}`}
      <small>{app.tag}</small>
    </button>
  );
}

// Our Products, as three rows: the assistant, the department apps, the tools.
export default function SuiteTierBar() {
  return (
    <nav className="tier-bar" aria-label="All Suite apps">
      {SUITE_TIERS.map((t) => (
        <div className="tier-bar-row" key={t.key} style={{ '--tint': t.tint }}>
          <span className="tier-bar-label">{t.title}</span>
          {t.apps.map((a) => <Pill key={a.id} app={a} />)}
        </div>
      ))}
    </nav>
  );
}
