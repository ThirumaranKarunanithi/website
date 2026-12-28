import Backdrop from '../fx/Backdrop';
import { STORY } from '../fx/story';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Stage from './Stage';
import pawnPhoto from '../../assets/trades/in-pawn.webp';
import financePhoto from '../../assets/trades/in-finance.webp';
import financeLogo from '../../assets/logo-daily-finance.webp';
import parkingPhoto from '../../assets/trades/parking-3d-tall.webp';
import parkingLogo from '../../assets/logo-parking.webp';
import agencyPhoto from '../../assets/trades/agency-3d-tall.webp';
import agencyLogo from '../../assets/logo-agency.webp';

import './business.css';

const rise = (i = 0) => ({
  initial: { y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] },
});

const LIVE = [
  {
    key: 'pawn',
    card: '#FFF3DD', tint: '#B45309',
    name: 'Pawnbroking',
    line: 'Loans against gold and silver: bills, interest, renewals, part payments, auctions and the day close, in Tamil and English.',
    photo: pawnPhoto, focus: '50% 50%',
    light: '#FFC46B',
    room: '#2A0A10',
    label: 'Gold being weighed at a gold loan counter',
    start: { online: ['Start online', 'https://pawnbroking.magizhchi.software/start.html?mode=on'], offline: ['Order offline', 'https://pawnbroking.magizhchi.software/start.html?mode=off'] },
    prices: 'https://pawnbroking.magizhchi.software/pricing.html',
    modes: {
      offline: {
        tab: 'Offline',
        plans: [
          { name: 'Gamma', price: '₹24,999 once', note: 'One counter, one computer. Care ₹4,999 a year from year two' },
          { name: 'Beta', price: '₹49,999 once', note: 'A busy shop with staff, up to 3 computers. Care ₹7,499 a year' },
          { name: 'Alpha', price: '₹99,999 once', note: 'Branches, accounts and the owner\'s phone. Care ₹9,999 a year' },
        ],
        points: [
          'Runs on your shop computer, with no internet needed for bills',
          'Your first year of support is free; Care from year two keeps you on the newest version',
          'Move online later, with all your data',
        ],
      },
      online: {
        tab: 'Online',
        plans: [
          { name: 'Gamma', price: '₹6,999 a year', note: 'Start ₹24,999, first year included' },
          { name: 'Beta', price: '₹19,999 a year', note: 'Setup ₹29,999 once' },
          { name: 'Alpha', price: '₹29,999 a year per branch', note: 'Setup ₹49,999 once for each branch' },
        ],
        points: [
          'Your records safe in the cloud, and your shop on the owner\'s phone',
          'Beta and Alpha keep your bill photos in the cloud too, and send an evening report from Magizhchi PA',
          'WhatsApp to customers for interest due, receipts, closed loans and auction notices',
          'New bills and rebills shown apart in every day and month report',
          'Or pay monthly: ₹699, ₹1,999 or ₹2,999 a month',
        ],
      },
    },
  },
  {
    key: 'finance',
    card: '#E3F6EF', tint: '#0F766E',
    name: 'Daily Finance',
    line: 'Daily collection loans, with weekly and monthly coming soon: collection lines, the collector\'s round, missed payments and the day close.',
    photo: financePhoto, focus: '50% 50%', logo: financeLogo,
    light: '#7CE7D6',
    room: '#08211E',
    label: 'A daily collection paid in cash at a finance office',
    start: { online: ['Start online', 'https://dailyfinance.magizhchi.software/signup.html?mode=on'], offline: ['Order offline', 'https://dailyfinance.magizhchi.software/signup.html?mode=off'] },
    prices: 'https://dailyfinance.magizhchi.software/pricing.html',
    modes: {
      offline: {
        tab: 'Offline',
        soon: 'The offline app is coming soon. Book now at this price.',
        plans: [
          { name: 'Gamma', price: '₹24,999 once', note: 'One desk, one computer. Care ₹4,999 a year from year two' },
          { name: 'Beta', price: '₹49,999 once', note: 'A busy office with staff, up to 3 computers. Care ₹7,499 a year' },
          { name: 'Alpha', price: '₹99,999 once', note: 'Branches, accounts and the owner\'s phone. Care ₹9,999 a year' },
        ],
        points: [
          'Runs on your office computer: collections, receipts, ledger and due list',
          'Your first year of support is free; Care from year two keeps you on the newest version',
          'Move online later, with all your data',
        ],
      },
      online: {
        tab: 'Online',
        plans: [
          { name: 'Gamma', price: '₹6,999 a year', note: 'Start ₹24,999, first year included' },
          { name: 'Beta', price: '₹19,999 a year', note: 'Setup ₹29,999 once' },
          { name: 'Alpha', price: '₹29,999 a year per branch', note: 'Setup ₹49,999 once for each branch' },
        ],
        points: [
          'A phone app for each collector: 2 in Gamma, 3 in Beta, 10 per branch in Alpha',
          'Collections, dues and reports on the owner\'s phone, records safe in the cloud',
          'Beta and Alpha: ask Magizhchi PA about your branches\' collections, dues and day close',
          'Each customer\'s home on the collector\'s phone: directions in Google Maps and the nearest customers first',
          'Alpha: change branches in one tap, and see today\'s collection of all branches together',
          'Or pay monthly: ₹699, ₹1,999 or ₹2,999 a month',
        ],
      },
    },
  },
  {
    key: 'parking',
    card: '#E8EEFA', tint: '#1D4FA3',
    name: 'Car Parking',
    line: 'Car parks that rent bays by the month: a live map of every bay, move in with deposit, monthly bills paid to your own UPI, and a gate phone that knows every car.',
    photo: parkingPhoto, focus: '50% 50%', logo: parkingLogo,
    light: '#FFC46B',
    room: '#0A1526',
    label: 'A car in a softly lit car park with a polished stone floor',
    start: { online: ['Start online', 'https://carparking.magizhchi.software/app/'] },
    demo: 'https://carparking.magizhchi.software/demo/',
    prices: 'https://carparking.magizhchi.software/#prices',
    modes: {
      online: {
        tab: 'Online',
        plans: [
          { name: 'Gamma', price: '₹6,999 a year', note: 'One car park, up to 10 bays. Start ₹24,999, first year included' },
          { name: 'Beta', price: '₹19,999 a year', note: 'One car park, 11 to 200 bays. Start ₹29,999, first year included' },
          { name: 'Alpha', price: '₹29,999 a year per car park', note: 'Two or more car parks, or one with more than 200 bays. Start ₹49,999 each, first year included' },
        ],
        points: [
          'Every bay on one floor map: free, taken, rent due or on hold, tap to see who has it',
          'Bills go out on the 1st, and rent comes straight to your own UPI',
          'The gate phone scans the pass or takes the last four digits, and works without signal',
          'Passes, bills and receipts reach your customers on WhatsApp, with no app to install',
        ],
      },
    },
  },
  {
    // "Talk to us" instead of "Start online" until choosing a plan is part of its sign-up.
    key: 'agency',
    card: '#F1EAFE', tint: '#5B21B6',
    name: 'Marketing Agency',
    line: 'Magizhchi Agency is for digital marketing agencies: every client\'s leads, posts, approvals, reports and GST bills in one place.',
    photo: agencyPhoto, focus: '50% 60%', logo: agencyLogo,
    light: '#FFC46B',
    room: '#1C0A45',
    label: 'Three small shops, the Magizhchi Agency flower and a phone showing a reel',
    talk: 'Marketing Agency',
    prices: '/prices/?app=agency',
    modes: {
      online: {
        tab: 'Online',
        plans: [
          { name: 'Gamma', price: '₹1,499 a month', note: 'Up to 5 clients, one login. No setup charge' },
          { name: 'Beta', price: '₹3,999 a month', note: 'Up to 25 clients, 5 logins. Setup ₹9,999 once' },
          { name: 'Alpha', price: '₹9,999 a month', note: '60 clients, then ₹99 a month each. Any number of logins, and branches. Setup ₹24,999 once' },
        ],
        points: [
          'Each client\'s logos, colours, fonts and patterns, kept once and used on their designs',
          'Your client opens a private page to approve posts, read reports and send their brand, with no password (Beta and Alpha)',
          'Proposals, monthly GST bills and who has not paid; the money comes straight to your own UPI',
          'Team tasks, monthly reports, and what each client leaves you after hours and costs',
          'Or pay yearly and get 2 months free: ₹14,990, ₹39,990 or ₹99,990',
        ],
        note: { text: 'Want posts only for your own business? That is', link: 'Magizhchi Marketing', href: '#product-marketing' },
      },
    },
  },
];


function LiveApp({ app, index }) {
  const [mode, setMode] = useState('online');
  const m = app.modes[mode];
  return (
    <motion.article id={`app-${app.key}`} className="biz-app" style={{ '--card': app.card, '--tint': app.tint }} {...rise(index)} aria-labelledby={`biz-${app.key}`}>
      <div className="biz-app-stage">
        <Stage photo={app.photo} focus={app.focus} light={app.light} room={app.room} label={app.label} tall dest />
      </div>
      <div className="biz-app-body">
        <div>
          <div className="biz-app-title">
            {app.logo && <img className="biz-app-logo" src={app.logo} alt={`${app.name} logo`} width="56" height="56" />}
            <h3 className="biz-app-name" id={`biz-${app.key}`}>{app.name}</h3>
          </div>
          {app.soon && <p className="biz-soon" style={{ margin: '10px 0 0' }}>{app.soon}</p>}
        </div>
        <p className="biz-text">{app.line}</p>
        {Object.keys(app.modes).length > 1 && <div className="biz-tabs" role="tablist" aria-label={`${app.name}: offline or online`}>
          {Object.entries(app.modes).map(([id, md]) => (
            <button
              key={id}
              type="button"
              role="tab"
              className="biz-tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
            >
              {md.tab}
            </button>
          ))}
        </div>}
        {m.soon && <p className="biz-soon" style={{ margin: 0 }}>{m.soon}</p>}
        <div className="biz-plans">
          {m.plans.map((p) => (
            <div className="biz-plan" key={p.name}>
              <p className="biz-plan-name">{p.name}</p>
              <div className="biz-plan-price">{p.price.split(' ')[0]}<span className="biz-plan-per">{p.price.split(' ').slice(1).join(' ')}</span></div>
              <div className="biz-plan-note">{p.note}</div>
            </div>
          ))}
        </div>
        <p className="biz-plan-note" style={{ margin: '-4px 0 0' }}>Every price is before GST; GST at 18% is added.</p>
        <ul className="biz-points">
          {m.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        {m.note && <p className="biz-plan-note" style={{ margin: 0 }}>{m.note.text} <a href={m.note.href} style={{ color: 'inherit', fontWeight: 700, textDecoration: 'underline' }}>{m.note.link}</a>.</p>}
        <div className="biz-actions">
          {app.start && <a className="biz-btn" href={app.start[mode][1]}>{app.start[mode][0]}</a>}
          {app.talk
            ? <a className="biz-btn" href="#contact" onClick={() => window.dispatchEvent(new CustomEvent('mz-want', { detail: app.talk }))}>Talk to us</a>
            : <a className={`biz-btn${app.start ? ' biz-btn-ghost' : ''}`} href={app.demo || '#contact'}>{app.demo ? 'Try the demo' : 'Book a demo'}</a>}
          <a className="biz-btn biz-btn-ghost" href={app.prices}>All plans</a>
        </div>
      </div>
    </motion.article>
  );
}

export default function BusinessApps() {
  return (
    <section id="business-apps" data-bd className="biz-bright" aria-labelledby="biz-title">
      <Backdrop {...STORY.business} />
      <div className="biz-wrap">
        <div className="biz-head">
          <motion.h2 className="biz-h2" id="biz-title" {...rise(0)}>Software made for your trade</motion.h2>
          <motion.p className="biz-lead" {...rise(1)}>
            Each business app runs your counter, your branches and your staff: offline on one computer, or online
            with a phone app. Use it alone, or connect it to the Magizhchi Business Suite below.
          </motion.p>
        </div>

        <div className="biz-live">
          {LIVE.map((app, i) => <LiveApp key={app.key} app={app} index={i} />)}
        </div>

        <p className="biz-credits">The people and places in our photos are illustrative.</p>
      </div>
    </section>
  );
}
