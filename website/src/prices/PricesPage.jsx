import { useEffect, useState } from 'react';
import TradeForm from '../journey/TradeForm';
import { APPS, BUNDLES, SINGLES } from './data';
import { FEATURES } from './features';
import logo from '../assets/logo-software-orange.webp';
import { room, portrait } from '../journey/rooms';
import { STAGES, phonesWord } from '../starter/words';
import starter from '../assets/starter/room-welcome-wide-1280.webp';
import logoPa from '../assets/logo-magizhchi-pa.webp';
import logoCrm from '../assets/logo-crm.webp';
import logoBooks from '../assets/suite/books.webp';
import logoPeople from '../assets/suite/people.webp';
import logoMarketing from '../assets/suite/marketing.webp';
import logoManager from '../assets/suite/manager.webp';
import logoMeet from '../assets/logo-magizhchi-meet.webp';
import logoForms from '../assets/logo-magizhchi-forms.webp';
import logoData from '../assets/logo-magizhchi-data.webp';
import logoBox from '../assets/logo-magizhchi-box.webp';
import logoMessenger from '../assets/suite/messenger.webp';
import logoId from '../assets/logo-magizhchi-id.webp';
import logoProvider from '../assets/suite/provider.webp';
import logoMail from '../assets/logo-magizhchi-maillook.webp';
import '../journey/journey.css';
import './prices.css';

const [pawn, finance, parking, agency, custom] = ['pawn', 'finance', 'parking', 'agency', 'end'].map((n) => room(n).small), suite = portrait('manager').src;

// Every price in one place: a tab for each business app, one for the Business Suite, one for a custom app.
// /prices/?app=finance opens that tab, so a price card can be sent to one customer.

const LOGOS = { pa: logoPa, crm: logoCrm, books: logoBooks, people: logoPeople, marketing: logoMarketing, manager: logoManager, meet: logoMeet,
  forms: logoForms, data: logoData, box: logoBox, messenger: logoMessenger, id: logoId, provider: logoProvider, maillook: logoMail };
const TABS = [
  { id: 'pawn', name: 'Pawnbroking', photo: pawn }, { id: 'finance', name: 'Daily Finance', photo: finance },
  { id: 'parking', name: 'Car Parking', photo: parking }, { id: 'agency', name: 'Marketing Agency', photo: agency },
  { id: 'starter', name: 'Starter', photo: starter }, { id: 'suite', name: 'Business Suite', photo: suite }, { id: 'custom', name: 'Custom app', photo: custom },
];
const PLANS = [['g', 'Gamma', 'One counter, starting out'], ['b', 'Beta', 'A busy shop with staff'], ['a', 'Alpha', 'Branches and accounts']];
const WHO = { parking: { g: 'Up to 10 bays', b: '11 to 200 bays', a: 'More bays, or more car parks' }, agency: { g: 'A freelancer', b: 'An agency with a team', a: 'A bigger agency, with branches' } };
const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const first = () => { const q = new URLSearchParams(window.location.search).get('app'); return TABS.some((t) => t.id === q) ? q : 'pawn'; };

const Switch = ({ label, options, value, pick }) => (
  <div className="pr-switch" role="group" aria-label={label}>
    {options.map(([v, t]) => <button key={String(v)} type="button" aria-pressed={value === v} onClick={() => pick(v)}>{t}</button>)}
  </div>
);

function Cell({ v }) {
  if (v === true) return <span className="pr-yes">Included</span>;
  if (v === false) return <span className="pr-no">Not in this plan</span>;
  return /^Coming soon/.test(v) ? <span className="pr-soon">{v}</span> : v;
}

function AppPrices({ app, onAsk }) {
  const [mode, setMode] = useState(app.off ? 'off' : 'on');
  const [yearly, setYearly] = useState(true);
  const [plan, setPlan] = useState('b'); // phones show one plan at a time
  const monthly = !yearly && app.on.g.mo;

  const price = (k) => {
    if (mode === 'off') { const [once, care] = app.off[k]; return { big: inr(once), unit: 'once', then: `Care from year two: ${inr(care)} a year` }; }
    const p = app.on[k], per = k === 'a' && app.per ? ` ${app.per}` : '';
    if (p.first && !p.mo) return { big: inr(p.setup), unit: `to start${per}`, then: `First year included. Then ${inr(p.yr)} a year${per}` };
    return { big: inr(monthly ? p.mo : p.yr), unit: `${monthly ? 'a month' : 'a year'}${per}`,
      then: p.first ? `Start with ${inr(p.setup)}, first year included` : p.setup ? `Setup ${inr(p.setup)} once${per}` : 'No setup charge' };
  };
  const said = (p) => `${p.big} ${p.unit}. ${p.then}`; // the form shows, and our team reads, the price in full
  const ask = (k, name) => onAsk({ trade: app.name, plan: name, mode: mode === 'off' ? 'Offline' : 'Online', cycle: mode === 'off' ? 'once' : monthly ? 'monthly' : 'yearly', price: said(price(k)) });

  return (
    <div className="pr-app" data-plan={plan}>
      <div className="pr-line">
        <div><h2>{app.name}</h2><p>{app.line}</p></div>
        <div className="pr-switches">
          {app.off && <Switch label="Where it runs" options={[['off', 'On your computer'], ['on', 'Online']]} value={mode} pick={setMode} />}
          {mode === 'on' && app.on.g.mo && <Switch label="Billing" options={[[true, 'Yearly, 2 months free'], [false, 'Monthly']]} value={yearly} pick={setYearly} />}
        </div>
      </div>
      <div className="pr-phoneplans"><Switch label="Plan" options={PLANS.map(([k, n]) => [k, n])} value={plan} pick={setPlan} /></div>
      <table className="pr-table">
        <thead>
          <tr>
            <th scope="col"><span className="pr-hide">What you get</span></th>
            {PLANS.map(([k, name, who]) => {
              const p = price(k);
              return (
                <th scope="col" key={k} data-k={k}>
                  <span className="pr-plan">{name}</span>
                  <span className="pr-who">{WHO[app.id]?.[k] || who}</span>
                  <strong>{p.big}</strong><span className="pr-unit">{p.unit}</span>
                  <span className="pr-then">{p.then}</span>
                  <button type="button" className="jr-btn" onClick={() => ask(k, name)}>Ask for {name}</button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {FEATURES[app.id][mode].map(([label, g, b, a]) => (
            <tr key={label}><th scope="row">{label}</th>{[['g', g], ['b', b], ['a', a]].map(([k, v]) => <td key={k} data-k={k}><Cell v={v} /></td>)}</tr>
          ))}
        </tbody>
      </table>
      <p className="pr-note">
        {mode === 'off' && 'Care keeps you on the newest version, with backup help and support. If you stop Care, the software keeps working; only updates and support stop.'}
        {mode === 'on' && app.photos && <>In Gamma, the {app.photos} stay on your computer, not in the cloud. Beta keeps them safe online and shows them on your phone.</>}
        {app.id === 'parking' && 'Gate staff and your customers never count as logins and never pay. An extra office login is ₹999 a year. A Gamma car park that grows past 10 bays moves to Beta, and its setup counts.'}
        {app.id === 'agency' && 'Your clients never count as logins and never pay us. Money for ads goes straight to the ad platforms and is not in these prices. Posts only for your own business? Take Marketing in the Business Suite.'}
      </p>
    </div>
  );
}

function SuitePrices({ onAsk }) {
  const [yearly, setYearly] = useState(true);
  const of = (m) => (yearly ? (m * 10) / 12 : m);
  return (
    <div>
      <div className="pr-line">
        <div><h2>Business Suite</h2><p>For your business with 10 people. Take a bundle, or only the apps you want.</p></div>
        <div className="pr-switches"><Switch label="Billing" options={[[true, 'Yearly, 2 months free'], [false, 'Monthly']]} value={yearly} pick={setYearly} /></div>
      </div>
      <div className="pr-bundles">
        {BUNDLES.map((b, i) => (
          <section key={b.id} data-hot={b.hot || undefined}>
            <h3>{b.name}</h3>
            <strong>{inr(of(b.month))}</strong><span className="pr-unit">a month</span>
            <p>{yearly ? `Billed ${inr(b.month * 10)} a year. ` : ''}Each extra person {inr(b.extra)} a month.</p>
            <ul>{i > 0 && <li>Everything in {BUNDLES[i - 1].name}</li>}{b.apps.map((a) => <li key={a}>{a}</li>)}</ul>
            <button type="button" className="jr-btn" onClick={() => onAsk({ trade: 'Business Suite', plan: b.name, mode: 'Online', cycle: yearly ? 'yearly' : 'monthly', price: `${inr(of(b.month))} a month, billed ${yearly ? 'yearly' : 'monthly'}` })}>Ask for {b.name}</button>
          </section>
        ))}
      </div>
      <p className="pr-note">On Pawnbroking Online or Daily Finance Online? The Business bundle is ₹1,999 a month for you.</p>
      <h3 className="pr-sub">Each app on its own</h3>
      <ul className="pr-singles">
        {SINGLES.map((s) => (
          <li key={s.id}>
            <img src={LOGOS[s.id]} alt="" width="52" height="52" loading="lazy" />
            <div><b>{s.name}</b><span>{s.does}</span></div>
            <div className="pr-one"><b>{s.price}</b><span>{s.more || (s.bundle && !s.price.startsWith('In the') ? `Also in the ${s.bundle} bundle` : '')}</span></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Magizhchi Starter: the words and prices of its own website, in English. */
function StarterPrices() {
  const [yearly, setYearly] = useState(true);
  return (
    <div>
      <div className="pr-line">
        <div><h2>Magizhchi Starter</h2><p>The best solution for all your needs: every enquiry in one list, for any business. 14 days free, no card.</p></div>
        <div className="pr-switches"><Switch label="Billing" options={[[true, 'Yearly, 2 months free'], [false, 'Monthly']]} value={yearly} pick={setYearly} /></div>
      </div>
      <div className="pr-bundles">
        {STAGES.map((s) => (
          <section key={s.id} data-hot={s.open || undefined}>
            <h3>{s.name}</h3>
            <strong>{inr(yearly ? s.year : s.month)}</strong><span className="pr-unit">{yearly ? 'a year' : 'a month'}</span>
            <p>{s.who[1]}. Each other branch {inr(yearly ? s.otherYear : s.other[0])} {yearly ? 'a year' : 'a month'}.</p>
            <ul>{[...s.has, phonesWord(s.phones)].map((x) => <li key={x[1]}>{x[1]}</li>)}</ul>
            {s.open ? <a className="jr-btn" href="/starter/?trial">Start 14 days free</a> : <a className="jr-btn jr-btn-soft" href="/starter/#plans">Opens soon</a>}
          </section>
        ))}
      </div>
      <p className="pr-note">No setup charge. The free days are for one business each. See how it works on the <a href="/starter/">Starter website</a>.</p>
    </div>
  );
}

const NEXT = ['Jewellery', 'Restaurant', 'Supermarket', 'Academy', 'Dental clinic', 'Logistics', 'Hotel', 'Another trade'];
const COUNTS = [
  ['The work it does', 'How many jobs the app must do: bills, stock, bookings, staff, reports.'],
  ['Who uses it', 'How many people, shops and phones will use it.'],
  ['Where it runs', 'On your computer, online, on phones, or all of them.'],
  ['What it joins', 'WhatsApp messages, Magizhchi PA, the Business Suite, or your old software and its records.'],
];

function CustomPrices({ onAsk }) {
  return (
    <div className="pr-custom">
      <div>
        <h2>An app made for your business</h2>
        <p className="pr-customlead">Your trade is not in the list, or you work in your own way? Tell us what the app should do. We will call you and give you a price for it.</p>
        <button type="button" className="jr-btn" onClick={() => onAsk({ trade: 'Another trade', plan: 'Custom app' })}>Ask for your price</button>
        <h3 className="pr-sub">Pick your trade</h3>
        <div className="pr-trades">{NEXT.map((t) => <button key={t} type="button" onClick={() => onAsk({ trade: t, plan: 'Custom app' })}>{t}</button>)}</div>
      </div>
      <div className="pr-counts">
        <h3>What decides the price</h3>
        <dl>{COUNTS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </div>
    </div>
  );
}

export default function PricesPage() {
  const [tab, setTab] = useState(first);
  const [about, setAbout] = useState(null);
  const app = APPS.find((a) => a.id === tab);

  useEffect(() => {
    document.title = `${tab === 'starter' ? 'Magizhchi ' : ''}${TABS.find((t) => t.id === tab).name} prices | Magizhchi Software`;
    const u = new URL(window.location.href); u.searchParams.set('app', tab); window.history.replaceState(null, '', u);
  }, [tab]);
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!step) return;
    const next = TABS[(TABS.findIndex((t) => t.id === tab) + step + TABS.length) % TABS.length];
    setTab(next.id); document.getElementById(`tab-${next.id}`).focus(); e.preventDefault();
  };

  return (
    <div className="pr">
      <header className="pr-top">
        <a href="/" className="jr-brand"><img src={logo} alt="" width="46" height="46" />Magizhchi Software</a>
        <a href="/website/" className="pr-home">Full website</a>
      </header>
      <main>
        <h1>Prices for every app</h1>
        <div className="pr-tabs" role="tablist" aria-label="Choose your business" onKeyDown={onKey}>
          {TABS.map((t) => (
            <button key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={tab === t.id} aria-controls="pr-panel" tabIndex={tab === t.id ? 0 : -1} onClick={() => setTab(t.id)}>
              <img src={t.photo} alt="" /><span>{t.name}</span>
            </button>
          ))}
        </div>
        <div id="pr-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
          {app && <AppPrices key={app.id} app={app} onAsk={setAbout} />}
          {tab === 'starter' && <StarterPrices />}
          {tab === 'suite' && <SuitePrices onAsk={setAbout} />}
          {tab === 'custom' && <CustomPrices onAsk={setAbout} />}
        </div>
      </main>
      <footer className="pr-foot">
        <p>GST at 18% is added to every price.{app && app.id !== 'agency' && ' App prices are the maximum retail price (MRP); your Magizhchi partner may offer a better price.'} WhatsApp and SMS messages beyond the included ones are paid from your own message wallet. Prices valid until 31 December 2028.</p>
        <p>Questions? Call or WhatsApp <a href="https://wa.me/917904996609">+91 79049 96609</a>.</p>
      </footer>
      <TradeForm key={about ? `${about.trade}${about.plan}` : 'none'} open={!!about} about={about} from="Prices page" onClose={() => setAbout(null)} />
    </div>
  );
}
