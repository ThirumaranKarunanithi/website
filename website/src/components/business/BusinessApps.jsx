import Backdrop from '../fx/Backdrop';
import { STORY } from '../fx/story';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Stage from './Stage';
import pawnPhoto from '../../assets/trades/in-pawn.jpg';
import financePhoto from '../../assets/trades/in-finance.jpg';
import jewelleryPhoto from '../../assets/trades/in-jewellery.jpg';
import parkingPhoto from '../../assets/trades/in-parking.jpg';
import dentalPhoto from '../../assets/trades/in-dental.jpg';
import academyPhoto from '../../assets/trades/in-academy.jpg';
import retailPhoto from '../../assets/trades/in-retail.jpg';
import logisticsPhoto from '../../assets/trades/in-logistics.jpg';
import restaurantPhoto from '../../assets/trades/in-restaurant.jpg';
import nextPhoto from '../../assets/trades/next-lobby.webp';
import tradeCredits from '../../assets/trades/credits.json';
import appCredits from '../../assets/apps-photos/credits.json';

const photoCredits = [...tradeCredits, ...appCredits];
import './business.css';

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 26 },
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
    modes: {
      offline: {
        tab: 'Offline',
        plans: [
          { name: 'Pawn Lite', price: '₹50,000', note: 'With Accounts ₹75,000' },
          { name: 'Pawn Main', price: '₹75,000', note: 'With Accounts ₹1,00,000' },
        ],
        points: [
          'Runs on your shop computer, with no internet needed',
          'Your first year of support is free',
          'Care plan from year two: ₹9,999 (Main) or ₹7,499 (Lite) a year, with updates and a cloud backup',
          'Move online later and pay only half the online setup',
        ],
      },
      online: {
        tab: 'Online',
        plans: [
          { name: 'Pay setup once', price: '₹2,999 a month', note: 'After a one-time ₹50,000 setup, per branch' },
          { name: 'No setup fee', price: '₹4,999 a month', note: '₹0 to start. Stay at least 12 months' },
        ],
        points: [
          'Every branch on one cloud, with the owner\'s phone app',
          'WhatsApp receipts and interest reminders to your customers',
          'An evening report from Magizhchi PA on your phone',
          'Small shop? Pawn Online Lite: ₹25,000 setup and ₹1,999 a month',
        ],
      },
    },
  },
  {
    key: 'finance',
    card: '#E3F6EF', tint: '#0F766E',
    name: 'Daily Finance',
    line: 'Daily, weekly and monthly collection loans: collection lines, the collector\'s round, missed payments and the day close.',
    photo: financePhoto, focus: '50% 50%',
    light: '#7CE7D6',
    room: '#08211E',
    label: 'A daily collection paid in cash at a finance office',
    soon: 'Launching soon: book now at the founding price',
    modes: {
      offline: {
        tab: 'Offline',
        plans: [
          { name: 'Daily Finance', price: '₹50,000', note: 'One-time licence' },
          { name: 'Care plan', price: '₹7,499 a year', note: 'From year two, with updates' },
        ],
        points: [
          'Runs on your office computer',
          'Collection lines, receipts and the day close in Tamil and English',
          'Your first year of support is free',
        ],
      },
      online: {
        tab: 'Online',
        plans: [
          { name: 'Pay setup once', price: '₹1,999 a month', note: 'After a one-time ₹25,000 setup, per branch' },
          { name: 'No setup fee', price: '₹2,999 a month', note: '₹0 to start. Stay at least 12 months' },
        ],
        points: [
          'A phone app for each collector, with today\'s round',
          '3 collector phones included; each extra phone is ₹199 a month',
          'WhatsApp receipts, and a note to the customer when a payment is missed',
        ],
      },
    },
  },
];

const NEXT = [
  { slug: 'jewellery', name: 'Jewellery shops', desc: 'Sales, old gold exchange, schemes, stock by weight and purity, hallmark details.', photo: jewelleryPhoto, focus: '50% 50%', light: '#9AD8FF', room: '#0A1626', label: 'A gold necklace shown in a jewellery showroom' },
  { slug: 'parking', name: 'Car parking rent', desc: 'Monthly passes, slots, rent due, gate entry and reminders.', photo: parkingPhoto, focus: '50% 50%', light: '#FFB27A', room: '#1C0F08', label: 'A car park with a gate and pass kiosk' },
  { slug: 'dental', name: 'Dental clinics', desc: 'Appointments, treatment charts, bills and recall reminders.', photo: dentalPhoto, focus: '50% 50%', light: '#BFE3FF', room: '#0B1A26', label: 'A dentist with a patient in a modern clinic' },
  { slug: 'academy', name: 'Academies, schools and colleges', desc: 'Admissions, batches, fees, attendance, exams and parents.', photo: academyPhoto, focus: '50% 50%', light: '#FFD27A', room: '#0E1324', label: 'A teacher with students at an academy' },
  { slug: 'retail', name: 'Retail billing', desc: 'Fast counter billing, barcode, stock, GST and offers.', photo: retailPhoto, focus: '50% 50%', light: '#FFC46B', room: '#140E0A', label: 'A cashier billing a family at the counter' },
  { slug: 'logistics', name: 'Logistics', desc: 'Bookings, trips, drivers, proof of delivery and freight bills.', photo: logisticsPhoto, focus: '50% 50%', light: '#FFB27A', room: '#140A04', label: 'Parcels scanned and loaded onto a truck' },
  { slug: 'restaurant', name: 'Restaurants and hotels', desc: 'Tables, kitchen orders, rooms, check-in and bills.', photo: restaurantPhoto, focus: '50% 50%', light: '#FFE0A8', room: '#1A1008', label: 'A family served a South Indian meal' },
  { slug: 'next', name: 'Your business next', desc: 'Tell us how your business works and we will build its app.', photo: nextPhoto, focus: '50% 50%', light: '#FFC46B', room: '#1E0E04', label: 'A luxury resort lobby' },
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
          <h3 className="biz-app-name" id={`biz-${app.key}`}>{app.name}</h3>
          {app.soon && <p className="biz-soon" style={{ margin: '10px 0 0' }}>{app.soon}</p>}
        </div>
        <p className="biz-text">{app.line}</p>
        <div className="biz-tabs" role="tablist" aria-label={`${app.name}: offline or online`}>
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
        </div>
        <div className="biz-plans">
          {m.plans.map((p) => (
            <div className="biz-plan" key={p.name}>
              <p className="biz-plan-name">{p.name}</p>
              <div className="biz-plan-price">{p.price.split(' ')[0]}<span className="biz-plan-per">{p.price.split(' ').slice(1).join(' ')}</span></div>
              <div className="biz-plan-note">{p.note}</div>
            </div>
          ))}
        </div>
        <ul className="biz-points">
          {m.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        <div className="biz-actions">
          <a className="biz-btn" href="#contact">Book a demo</a>
          <a className="biz-btn biz-btn-ghost" href="#pricing">All prices</a>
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

        <div className="biz-next-head">
          <motion.h3 className="biz-h2" style={{ fontSize: 'clamp(32px, 4.4vw, 60px)' }} {...rise(0)}>
            Every trade gets its own app
          </motion.h3>
          <motion.p className="biz-lead" {...rise(1)}>
            These are on the way, built the same way: offline or online, in Tamil and English, and ready to
            join the Suite. Tell us yours and you can be the first shop on it.
          </motion.p>
        </div>
        <div className="biz-next">
          {NEXT.map((n, i) => (
            <motion.div id={`trade-${n.slug}`} className="biz-next-item" key={n.name} {...rise(i % 4)}>
              <Stage photo={n.photo} focus={n.focus} light={n.light} room={n.room} label={n.label} dest />
              <div>
                <h4 className="biz-next-name">{n.name}</h4>
                <p className="biz-next-desc">{n.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="biz-credits">
          Photos:{' '}
          {photoCredits.filter((p) => p.license !== 'CC0' && p.license !== 'public domain').map((p, i) => (
            <span key={p.file}>
              {i > 0 && ' · '}
              <a href={p.page} target="_blank" rel="noopener noreferrer">{p.creator}</a>, <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a>
            </span>
          ))}
          {' '}· other stock photos CC0 or public domain, via Wikimedia Commons and Openverse. Trade scenes are illustrative.
        </p>
      </div>
    </section>
  );
}
