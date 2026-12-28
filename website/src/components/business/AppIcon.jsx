import { useRef } from 'react';
import flyTo, { ready } from './flyTo';

// One glossy app icon. Tapping it takes the camera through the app's room to its details.
export default function AppIcon({ app, size = 'md', showTag = false }) {
  const tile = useRef(null);
  return (
    <button
      type="button"
      className={`app-ico app-ico-${app.photo ? 'photo' : size}`}
      onPointerEnter={() => ready(app.id)}
      onFocus={() => ready(app.id)}
      onClick={() => flyTo(app, tile.current)}
      aria-label={`${app.name}${app.status ? ` (${app.status})` : ''}: see details`}
    >
      <span ref={tile} className="app-ico-tile">
        {app.photo || app.logo
          ? <img src={app.photo || app.logo} srcSet={app.photoSet} sizes={app.photoSet ? '(max-width: 640px) 44vw, 260px' : undefined} alt="" decoding="async" style={app.focus ? { objectPosition: app.focus } : undefined} />
          : <span className="app-ico-mono">{app.mono}</span>}
        {app.badge && <img className="app-ico-badge" src={app.badge} alt="" decoding="async" />}
      </span>
      <span className="app-ico-name">{app.name}</span>
      {showTag && app.tag && <span className="app-ico-tag">{app.tag}</span>}
      {app.status && <span className={`app-ico-status s-${app.status.toLowerCase()}`}>{app.status}</span>}
    </button>
  );
}
