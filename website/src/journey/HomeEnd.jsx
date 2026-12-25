import { APPS, BUNDLES } from '../prices/data';
import pawn from '../assets/trades/in-pawn.webp';
import finance from '../assets/trades/in-finance.webp';
import parking from '../assets/trades/parking-3d.webp';
import agency from '../assets/trades/agency-3d.webp';
import suite from '../assets/story/noon.webp';
import custom from '../assets/story/morning.webp';
import logo from '../assets/logo-software-orange.webp';

// The end of the home page: a door to each app's prices, then how to reach us.

const inr = (n) => `₹${n.toLocaleString('en-IN')}`;
const start = (id) => {
  const a = APPS.find((x) => x.id === id);
  if (id === 'agency') return [`From ${inr(a.on.g.mo)}`, 'a month, for 5 clients'];
  return a.off ? [`From ${inr(a.off.g[0])}`, 'once, on your computer'] : [`From ${inr(a.on.g.setup)}`, 'to start, first year included'];
};
const DOORS = [
  ['pawn', 'Pawnbroking', pawn, ...start('pawn')],
  ['finance', 'Daily Finance', finance, ...start('finance')],
  ['parking', 'Car Parking', parking, ...start('parking')],
  ['agency', 'Marketing Agency', agency, ...start('agency')],
  ['suite', 'Business Suite', suite, `From ${inr(BUNDLES[0].month)}`, 'a month, for 10 people'],
  ['custom', 'Custom app', custom, 'Your own app', 'ask for your price'],
];

export function PriceDoors() {
  return (
    <section className="jr-prices" aria-labelledby="jr-prices-title">
      <h2 id="jr-prices-title">See the price before you call.</h2>
      <p>Open your business to see every plan and what is in it. GST is extra.</p>
      <ul>
        {DOORS.map(([id, name, photo, price, unit]) => (
          <li key={id}>
            <a href={`/prices/?app=${id}`}>
              <img src={photo} alt="" loading="lazy" />
              <span><b>{name}</b><strong>{price}</strong><small>{unit}</small></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

const MAP = 'https://www.google.com/maps/search/?api=1&query=Vaithiyanatha+Iyer+Street+Shenoy+Nagar+Madurai';

export function Reach({ onAsk }) {
  return (
    <footer className="jr-reach" id="contact">
      <div className="jr-reach-top">
        <div>
          <h2>Talk to us in Madurai.</h2>
          <button type="button" className="jr-btn" onClick={onAsk}>Tell us your trade</button>
        </div>
        <dl>
          <div><dt>Call</dt><dd><a href="tel:+917904996609">+91 79049 96609</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href="https://wa.me/917904996609" target="_blank" rel="noopener noreferrer">+91 79049 96609</a></dd></div>
          <div><dt>Email</dt><dd><a href="mailto:thirumarankarunanithi@magizhchi.software">thirumarankarunanithi<wbr />@magizhchi.software</a></dd></div>
          <div><dt>Visit</dt><dd><a href={MAP} target="_blank" rel="noopener noreferrer">Pooja building, Plot No 17, Vaithiyanatha Iyer Street, Shenoy Nagar, Madurai</a></dd></div>
        </dl>
      </div>
      <div className="jr-reach-end">
        <p><img src={logo} alt="" width="44" height="44" />© {new Date().getFullYear()} Magizhchi Software (OPC) Pvt Ltd.</p>
        <nav aria-label="More">
          <a href="/website/">Full website</a><a href="/prices/">Prices</a><a href="/website/#why">Why us</a><a href="https://magizhchi.academy/">Magizhchi Academy</a><a href="/privacy/">Privacy policy</a>
        </nav>
      </div>
    </footer>
  );
}
