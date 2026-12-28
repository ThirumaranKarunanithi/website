import './band.css';
import { STAGES } from './words';

// Magizhchi Starter beside the Business Suite: its room, what it is, and the free trial. Used on the home page and the full website.
const files = import.meta.glob(['../assets/starter/room-welcome-*.webp', '../assets/starter/logo-256.webp'], { eager: true, query: '?url', import: 'default' });
const pic = (n) => files[`../assets/starter/${n}.webp`];
export const starterLogo = pic('logo-256');
const from = `₹${STAGES[0].month.toLocaleString('en-IN')}`;

export default function StarterBand() {
  return (
    <section className="sb" id="starter" aria-labelledby="sb-title">
      <picture>
        <source media="(max-width: 820px)" srcSet={`${pic('room-welcome-phone-780')} 780w, ${pic('room-welcome-phone-1560')} 1560w`} sizes="100vw" />
        <img src={pic('room-welcome-wide-1920')} srcSet={[1280, 1920, 2880, 3840].map((w) => `${pic(`room-welcome-wide-${w}`)} ${w}w`).join(', ')} sizes="max(100vw, 160vh)" alt="" loading="lazy" />
      </picture>
      <div>
        <h2 id="sb-title">Magizhchi Starter. <span>The best solution for all your needs.</span></h2>
        <p>Every enquiry comes into one list, your team calls back on time, and you see who bought. Start here, then add the Business Suite as you grow.</p>
        <div className="sb-two"><a className="sb-btn" href="/starter/?trial">Start 14 days free</a><a className="sb-btn sb-soft" href="/starter/">Open the Starter website</a></div>
        <p className="sb-small">No card. After that from {from} a month + GST.</p>
      </div>
    </section>
  );
}

/** One line that leads to Starter, for the places where the Business Suite is shown. */
export function StarterLine() {
  return (
    <aside className="sb-line" aria-label="Magizhchi Starter">
      <img src={starterLogo} alt="" width="76" height="76" />
      <div><b>Magizhchi Starter</b><span>The best solution for all your needs: every enquiry in one list, for any business.</span></div>
      <a className="sb-btn" href="/starter/?trial">Start 14 days free</a><a className="sb-btn sb-soft" href="/starter/">See Starter</a>
    </aside>
  );
}
