import Backdrop from '../fx/Backdrop';
import { STORY } from '../fx/story';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Stage from './Stage';
import pawnPhoto from '../../assets/trades/in-pawn.jpg';
import financePhoto from '../../assets/trades/in-finance.jpg';
import logoPa from '../../assets/logo-magizhchi-pa.webp';
import logoId from '../../assets/logo-magizhchi-id.png';
import logoBox from '../../assets/logo-magizhchi-box.png';
import logoData from '../../assets/logo-magizhchi-data.png';
import logoForms from '../../assets/logo-magizhchi-forms.png';
import logoMeet from '../../assets/logo-magizhchi-meet.png';
import logoMail from '../../assets/logo-magizhchi-maillook.png';
import logoCrm from '../../assets/logo-crm.png';
import logoBooks from '../../assets/suite/books.png';
import logoPeople from '../../assets/suite/people.png';
import logoManager from '../../assets/suite/manager.png';
import logoMarketing from '../../assets/suite/marketing.png';
import logoMessenger from '../../assets/suite/messenger.png';
import logoProvider from '../../assets/suite/provider.webp';
import './business.css';

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] },
});

// kind: on top / product / tool. `link` says what it does with a business app, in one plain sentence.
const APPS = [
  { id: 'pa', name: 'Magizhchi PA', kind: 'On top of everything', logo: logoPa, bundle: 'Pro',
    what: 'Your assistant for the whole business. Ask in Tamil or English, by voice or chat.',
    link: 'Every evening it tells you how many loans closed, the interest taken and the cash in hand, and does jobs when you ask.' },
  { id: 'marketing', name: 'Marketing', kind: 'Product', logo: logoMarketing, bundle: 'Pro',
    what: 'One reel posted to Instagram, Facebook and YouTube in one click, plus ads and WhatsApp offers.',
    link: 'Sends your gold rate and festival offers on WhatsApp to customers who said yes.' },
  { id: 'crm', name: 'CRM', kind: 'Product', logo: logoCrm, bundle: 'Business',
    what: 'Enquiries, follow-ups and customers, shared by your sales team.',
    link: 'Customers whose interest is due become follow-ups for your staff, and stop by themselves once paid.' },
  { id: 'books', name: 'Books', kind: 'Product', logo: logoBooks, bundle: 'Business',
    what: 'Accounts: day book, ledgers, GST, profit and loss and the balance sheet.',
    link: 'Each closed loan and each collection is entered in your books without typing.' },
  { id: 'people', name: 'People', kind: 'Product', logo: logoPeople, bundle: 'Business',
    what: 'Staff, attendance, leave, salaries, payslips and letters.',
    link: 'Branch staff check in from their phone, and the payroll knows who worked where.' },
  { id: 'manager', name: 'Manager', kind: 'Product', logo: logoManager, bundle: 'Business',
    what: 'The owner\'s control room: every branch, approval and number on one screen.',
    link: 'Shows each branch\'s loans, collections and cash beside your other businesses.' },
  { id: 'meet', name: 'Meet', kind: 'Tool', logo: logoMeet, bundle: 'Add-on',
    what: 'Video meetings, classes and calls that ring like a phone.',
    link: 'Holds the weekly branch meeting, and calls a branch in one tap.' },
  { id: 'forms', name: 'Forms', kind: 'Tool', logo: logoForms, bundle: 'Starter',
    what: 'Forms and surveys with approvals.',
    link: 'Asks customers to rate the branch after a loan closes.' },
  { id: 'maillook', name: 'MailLook', kind: 'Tool', logo: logoMail, bundle: 'Add-on',
    what: 'Email that sorts itself and writes replies with you.',
    link: 'Keeps bank and auditor mail apart from the rest.' },
  { id: 'messenger', name: 'Messenger', kind: 'Tool', logo: logoMessenger, bundle: 'Free',
    what: 'Chat for your team, with groups for each branch.',
    link: 'A branch can ask the head office about a loan right from the counter.' },
  { id: 'box', name: 'Box', kind: 'Tool', logo: logoBox, bundle: 'Starter',
    what: 'Cloud storage for your files and photos.',
    link: 'Keeps the backups, item photos and customer ID copies safe.' },
  { id: 'data', name: 'Data', kind: 'Tool', logo: logoData, bundle: 'Pro',
    what: 'Turns photos of paper, bills and handwriting into Excel.',
    link: 'Moves your old paper loan ledgers into the app.' },
  { id: 'provider', name: 'Provider', kind: 'Tool', logo: logoProvider, bundle: 'With any plan',
    what: 'Sends WhatsApp, SMS and email for every app.',
    link: 'Sends the receipt, the interest reminder and the auction notice to your customer.' },
  { id: 'pay', name: 'Pay', kind: 'Tool', mono: 'Pay', bundle: 'With any plan',
    what: 'Take payments by UPI QR, checked by your staff, or by card.',
    link: 'Customers can pay interest from home, and the bill shows it.' },
  { id: 'id', name: 'Magizhchi ID', kind: 'Tool', logo: logoId, bundle: 'Free',
    what: 'One sign-in for every app, your business, its branches and who may do what.',
    link: 'Your staff use one sign-in for the business app and every Suite app.' },
];

// The same apps, said for a daily finance office.
const LINK_DF = {
  pa: 'Every evening it tells you what each collector took, who missed a payment, and the cash in hand.',
  marketing: 'Sends new loan offers on WhatsApp to customers who said yes.',
  crm: 'Customers who missed a payment become follow-ups for your staff, and stop by themselves once paid.',
  books: 'Each collection and each new loan is entered in your books without typing.',
  people: 'Collectors check in from their phone, and the payroll knows their rounds.',
  manager: 'Shows each line\'s collections and overdue amount beside your other businesses.',
  id: 'Your collectors use one sign-in for the collection app and every Suite app.',
  messenger: 'A collector can message the office from the round.',
  box: 'Keeps the backups and customer ID copies safe.',
  provider: 'Sends the receipt, the due reminder and the missed-payment note to your customer.',
  pay: 'Customers can pay the day\'s amount by UPI, and the collection shows it.',
  forms: 'Takes new loan applications from a link or QR code.',
  meet: 'Holds the weekly collectors\' meeting, and calls a collector in one tap.',
  data: 'Moves your old paper collection books into the app.',
  maillook: 'Keeps bank and auditor mail apart from the rest.',
};

const CENTRES = {
  pawn: { name: 'Pawnbroking', photo: pawnPhoto, light: '#FFC46B', room: '#2A0A10' },
  finance: { name: 'Daily Finance', photo: financePhoto, light: '#7CE7D6', room: '#08211E' },
};

const FLOW = [
  { app: 'Pawnbroking', what: 'A customer closes a loan at the counter.' },
  { app: 'Provider', what: 'The WhatsApp receipt reaches them in Tamil a moment later.' },
  { app: 'Books', what: 'The interest is entered in the day book by itself.' },
  { app: 'Manager', what: 'The branch\'s numbers change on the owner\'s screen.' },
  { app: 'Magizhchi PA', what: 'At night: "12 loans closed, ₹48,200 interest, cash matches."' },
];

const pos = (i, n) => {
  const a = (-90 + (360 / n) * i) * (Math.PI / 180);
  return { x: 50 + 40 * Math.cos(a), y: 50 + 40 * Math.sin(a) };
};

export default function SuiteConnect() {
  const [sel, setSel] = useState('pa');
  const [centre, setCentre] = useState('pawn');
  const app = APPS.find((a) => a.id === sel);
  const c = CENTRES[centre];

  return (
    <section id="suite" data-bd className="biz-bright" aria-labelledby="suite-title">
      <Backdrop {...STORY.suite} />
      <div className="biz-wrap">
        <div className="biz-head">
          <motion.h2 className="biz-h2" id="suite-title" {...rise(0)}>One brain for your whole business</motion.h2>
          <motion.p className="biz-lead" {...rise(1)}>
            The Magizhchi Business Suite is 15 apps on one sign-in. Your business app sits in the middle; each
            Suite app does one job around it. Tap any app to see what it does for your shop.
          </motion.p>
        </div>

        <div className="suite-grid">
          <motion.div className="suite-map" {...rise(0)}>
            <svg className="suite-lines" viewBox="0 0 100 100" aria-hidden="true">
              {APPS.map((a, i) => {
                const p = pos(i, APPS.length);
                const on = a.id === sel;
                return (
                  <g key={a.id}>
                    <line className={`suite-line${on ? ' on' : ''}`} x1="50" y1="50" x2={p.x} y2={p.y} />
                    {on && (
                      <circle r="0.9" className="suite-pulse">
                        <animateMotion dur="1.6s" repeatCount="indefinite" path={`M50 50 L${p.x} ${p.y}`} />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="suite-core">
              <Stage light={c.light} room={c.room} label={`${c.name}, the business app in the middle`} tilt={false} photo={c.photo} />
              <span className="suite-core-name">{c.name}</span>
            </div>
            {APPS.map((a, i) => {
              const p = pos(i, APPS.length);
              return (
                <button
                  key={a.id}
                  type="button"
                  className="suite-node"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  aria-pressed={a.id === sel}
                  aria-label={a.name}
                  onClick={() => setSel(a.id)}
                  onMouseEnter={() => setSel(a.id)}
                  onFocus={() => setSel(a.id)}
                >
                  {a.logo ? <img src={a.logo} alt="" loading="lazy" /> : <span className="suite-mono" style={{ background: '#FF6A1A' }}>{a.mono}</span>}
                </button>
              );
            })}
          </motion.div>

          <div className="suite-detail">
            <div className="suite-chips" role="group" aria-label="Business app in the middle">
              {Object.entries(CENTRES).map(([id, ce]) => (
                <button key={id} type="button" className="biz-chip" aria-pressed={centre === id} onClick={() => setCentre(id)}>
                  {ce.name}
                </button>
              ))}
            </div>
            <motion.div className="suite-card" key={sel} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} aria-live="polite">
              <div className="suite-card-top">
                <div className="suite-card-logo">
                  {app.logo ? <img src={app.logo} alt="" /> : <span className="suite-mono" style={{ background: '#FF6A1A' }}>{app.mono}</span>}
                </div>
                <div>
                  <h3 className="biz-h3" style={{ margin: 0 }}>{app.name}</h3>
                  <p className="suite-label">{app.kind} · {app.bundle === 'Free' ? 'Free forever' : app.bundle === 'Add-on' || app.bundle === 'With any plan' ? app.bundle : `In ${app.bundle}`}</p>
                </div>
              </div>
              <p className="biz-text" style={{ color: 'var(--ink)' }}>{app.what}</p>
              <p className="biz-text"><strong style={{ color: 'var(--gold)' }}>With {c.name}: </strong>{centre === 'finance' ? LINK_DF[app.id] : app.link}</p>
            </motion.div>
            <p className="biz-text">Don't need the Suite? Every business app works on its own. Add Suite apps one at a time, whenever you like.</p>
            <div className="biz-actions">
              <a className="biz-btn" href="#pricing">See Suite prices</a>
              <a className="biz-btn biz-btn-ghost" href="#solutions">Each app in detail</a>
            </div>
          </div>
        </div>

        <div className="suite-flow">
          <motion.h3 className="biz-h2" style={{ fontSize: 'clamp(30px, 4vw, 54px)' }} {...rise(0)}>Follow one pawn bill</motion.h3>
          <motion.p className="biz-lead" {...rise(1)}>Nobody types anything twice. This is what happens when the Suite is connected.</motion.p>
          <ol className="suite-steps">
            {FLOW.map((f, i) => (
              <motion.li className="suite-step" key={f.app} style={{ '--d': `${i * 2}s` }} {...rise(i)}>
                <span className="suite-step-app">{f.app}</span>
                <p className="suite-step-what">{f.what}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
