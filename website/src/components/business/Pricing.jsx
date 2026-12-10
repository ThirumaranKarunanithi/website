import Backdrop from '../fx/Backdrop';
import { STORY } from '../fx/story';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import './business.css';

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] },
});

const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

const BUNDLES = [
  { id: 'starter', name: 'Starter', month: 999, extra: 59, flag: 'To get going',
    blurb: 'Sign-in, files, chat and forms for the whole team.',
    apps: ['Magizhchi ID and Messenger', 'Box with 25 GB', 'Forms'] },
  { id: 'business', name: 'Business', month: 2999, extra: 149, flag: 'Most businesses choose this', hot: true,
    blurb: 'Everything in Starter, and the apps that run the business.',
    apps: ['CRM', 'Books', 'People', 'Manager, the owner\'s control room'] },
  { id: 'pro', name: 'Pro', month: 6999, extra: 349, flag: 'The whole Suite',
    blurb: 'Everything in Business, with an assistant for everyone.',
    apps: ['Magizhchi PA for every person', 'Marketing', 'Data, 1,000 pages a month'] },
];

// What each app costs alone, and the smallest bundle that has it.
const PICKS = [
  { id: 'crm', name: 'CRM', alone: 1499, in: 'business' },
  { id: 'books', name: 'Books', alone: 1499, in: 'business' },
  { id: 'people', name: 'People', alone: 1499, in: 'business' },
  { id: 'manager', name: 'Manager', alone: null, in: 'business' },
  { id: 'forms', name: 'Forms', alone: 499, in: 'starter' },
  { id: 'marketing', name: 'Marketing', alone: 1999, in: 'pro' },
  { id: 'pa', name: 'Magizhchi PA', alone: 1499, in: 'pro' },
  { id: 'data', name: 'Data', alone: 499, in: 'pro' },
  { id: 'meet', name: 'Meet', alone: 999, in: null },
];
const ORDER = ['starter', 'business', 'pro'];

const SINGLE = [
  ['CRM, Books or People', '₹1,499 a month each'],
  ['Marketing', '₹1,999 a month, plus ad spend and messages at cost'],
  ['Magizhchi PA for a team', 'from ₹1,499 a month'],
  ['Meet', '₹999 a month'],
  ['Forms', '₹499 a month'],
  ['Data', '₹499 for 1,000 pages'],
  ['Box, more storage', '₹299 for each 100 GB'],
  ['WhatsApp and SMS messages', 'Meta\'s price plus 15%, from your own wallet'],
];

const APPS_TABLE = [
  ['Pawnbroking Lite (offline)', '₹50,000 once', 'With Accounts ₹75,000. Care plan ₹7,499 a year from year two.'],
  ['Pawnbroking Main (offline)', '₹75,000 once', 'With Accounts ₹1,00,000. Care plan ₹9,999 a year from year two.'],
  ['Pawnbroking Online', '₹50,000 setup + ₹2,999 a month', 'Per branch. Or no setup fee: ₹4,999 a month, at least 12 months.'],
  ['Pawn Online Lite', '₹25,000 setup + ₹1,999 a month', 'For a single small shop.'],
  ['Extra branch (online)', '₹15,000 setup + ₹1,999 a month', '3 staff logins each; extra login ₹199 a month.'],
  ['Daily Finance (offline)', '₹50,000 once', 'Care plan ₹7,499 a year from year two.'],
  ['Daily Finance Online', '₹25,000 setup + ₹1,999 a month', 'Per branch, 3 collector phones. Or no setup fee: ₹2,999 a month, at least 12 months.'],
  ['Extra collector phone', '₹199 a month', ''],
];

export default function Pricing() {
  const [tab, setTab] = useState('suite');
  const [yearly, setYearly] = useState(true);
  const [picked, setPicked] = useState(['crm', 'books']);
  const [hasApp, setHasApp] = useState(false);

  const monthOf = (m) => (yearly ? (m * 10) / 12 : m);
  const bundlePrice = (b) => (b.id === 'business' && hasApp ? 1999 : b.month);

  const plan = useMemo(() => {
    const chosen = PICKS.filter((p) => picked.includes(p.id));
    const aloneSum = chosen.reduce((s, p) => s + (p.alone ?? 0), 0);
    const needs = chosen.filter((p) => p.in).map((p) => ORDER.indexOf(p.in));
    const level = needs.length ? Math.max(...needs) : -1;
    const extras = chosen.filter((p) => !p.in).reduce((s, p) => s + p.alone, 0);
    const mustBundle = chosen.some((p) => p.alone === null);
    if (level < 0) return { label: chosen.length ? 'Just these apps' : 'Pick the apps you want', total: aloneSum, save: 0 };
    const b = BUNDLES[level];
    const bTotal = bundlePrice(b) + extras;
    if (mustBundle || bTotal <= aloneSum) {
      return { label: `${b.name} bundle${extras ? ' + Meet' : ''}`, total: bTotal, save: Math.max(0, aloneSum - bTotal) };
    }
    return { label: 'These apps on their own', total: aloneSum, save: 0, hint: `For ${inr(monthOf(bTotal - aloneSum))} more a month, ${b.name} gives you every app in it.` };
  }, [picked, hasApp, yearly]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <section id="pricing" data-bd className="biz-light" aria-labelledby="price-title">
      <Backdrop {...STORY.pricing} />
      <div className="biz-wrap">
        <div className="biz-head">
          <motion.h2 className="biz-h2" id="price-title" {...rise(0)}>Prices you can plan around</motion.h2>
          <motion.p className="biz-lead" {...rise(1)}>
            Buy a business app alone, a Suite bundle alone, or both together for less. Yearly plans cost ten
            months. GST at 18% is added to every price.
          </motion.p>
        </div>

        <div className="price-bar">
          <div className="price-tabs" role="tablist" aria-label="Which prices">
            <button type="button" role="tab" className="biz-tab" aria-selected={tab === 'suite'} onClick={() => setTab('suite')}>Business Suite</button>
            <button type="button" role="tab" className="biz-tab" aria-selected={tab === 'apps'} onClick={() => setTab('apps')}>Business apps</button>
          </div>
          {tab === 'suite' && (
            <div className="price-tabs" role="group" aria-label="Billing">
              <button type="button" className="biz-tab" aria-selected={!yearly} onClick={() => setYearly(false)}>Monthly</button>
              <button type="button" className="biz-tab" aria-selected={yearly} onClick={() => setYearly(true)}>Yearly, 2 months free</button>
            </div>
          )}
        </div>

        {tab === 'suite' ? (
          <>
            <div className="price-cards">
              {BUNDLES.map((b, i) => (
                <motion.article className={`price-card${b.hot ? ' hot' : ''}`} key={b.id} {...rise(i)} aria-labelledby={`pb-${b.id}`}>
                  <h3 className="price-name" id={`pb-${b.id}`}>{b.name}</h3>
                  <span className="price-flag">{b.flag}</span>
                  <div className="price-num">{inr(monthOf(bundlePrice(b)))}<small>a month</small></div>
                  <div className="price-small">
                    For your business with 10 people. Each extra person {inr(b.extra)}.
                    {yearly && ` Billed ${inr(bundlePrice(b) * 10)} a year.`}
                  </div>
                  <p className="biz-text">{b.blurb}</p>
                  <ul className="biz-points">{b.apps.map((a) => <li key={a}>{a}</li>)}</ul>
                  <a className={`biz-btn${b.hot ? '' : ' biz-btn-ghost'}`} href="#contact" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Ask for this plan</a>
                </motion.article>
              ))}
            </div>
            <p className="price-gst">
              Free forever: Magizhchi ID, Messenger and 5 GB of Box for one business.
              On Pawnbroking Online or Daily Finance Online? The Business bundle is ₹1,999 a month for you.
            </p>

            <div className="price-builder">
              <motion.div className="price-picks" {...rise(0)}>
                <h3 className="biz-h3">Build your own</h3>
                <p className="biz-text">Pick only the apps you want. We show the cheapest way to get them.</p>
                <div className="price-pick-row" role="group" aria-label="Apps you want">
                  {PICKS.map((p) => (
                    <button key={p.id} type="button" className="price-pick" aria-pressed={picked.includes(p.id)} onClick={() => toggle(p.id)}>
                      {p.name}
                    </button>
                  ))}
                </div>
                <label style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
                  <input type="checkbox" checked={hasApp} onChange={(e) => setHasApp(e.target.checked)} style={{ width: 20, height: 20, accentColor: '#E85A0C' }} />
                  I use Pawnbroking Online or Daily Finance Online
                </label>
              </motion.div>
              <motion.div className="price-total" {...rise(1)} aria-live="polite">
                <span style={{ fontWeight: 700, color: '#E9D5C3' }}>{plan.label}</span>
                <div className="price-num">{inr(monthOf(plan.total))}<small style={{ color: '#E9D5C3' }}>a month</small></div>
                {plan.save > 0 && <span style={{ fontWeight: 800, fontSize: 18 }}>You save {inr(monthOf(plan.save))} a month</span>}
                {plan.hint && <span style={{ color: '#E9D5C3', fontSize: 15 }}>{plan.hint}</span>}
                <span style={{ color: '#E9D5C3', fontSize: 15 }}>{yearly ? 'Billed yearly' : 'Billed monthly'}, GST extra, 10 people included.</span>
                <a className="biz-btn" href="#contact" style={{ alignSelf: 'flex-start', marginTop: 8 }}>Talk to us about this</a>
              </motion.div>
            </div>

            <motion.div style={{ marginTop: 64 }} {...rise(0)}>
              <h3 className="biz-h3">Single apps</h3>
              <table className="price-table">
                <thead><tr><th scope="col">App</th><th scope="col">Price</th></tr></thead>
                <tbody>{SINGLE.map(([a, p]) => <tr key={a}><td>{a}</td><td className="num">{p}</td></tr>)}</tbody>
              </table>
            </motion.div>
          </>
        ) : (
          <motion.div {...rise(0)}>
            <table className="price-table">
              <thead><tr><th scope="col">App</th><th scope="col">Price</th><th scope="col">What's included</th></tr></thead>
              <tbody>{APPS_TABLE.map(([a, p, n]) => <tr key={a}><td style={{ fontWeight: 700 }}>{a}</td><td className="num">{p}</td><td>{n}</td></tr>)}</tbody>
            </table>
            <p className="price-gst">Messages to your customers (WhatsApp and SMS) are paid from your own wallet at Meta's price plus 15%.</p>
          </motion.div>
        )}

        <div className="price-extras">
          {[
            ['Founding shops', 'The first 25 shops on Pawnbroking Online keep their price for three years.'],
            ['Bring a shop, get a month', 'For every shop you bring that starts paying, your next month is free.'],
            ['Offline today, online later', 'Move from the offline app to online for half the setup, with all your data.'],
          ].map(([t, d], i) => (
            <motion.div className="price-extra" key={t} {...rise(i)}>
              <h3 className="biz-h3" style={{ fontSize: 22 }}>{t}</h3>
              <p className="biz-text">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
