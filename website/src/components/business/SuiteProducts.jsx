import { motion } from 'framer-motion';
import Stage from './Stage';
import logoBooks from '../../assets/suite/books.webp';
import logoPeople from '../../assets/suite/people.webp';
import logoManager from '../../assets/suite/manager.webp';
import logoMarketing from '../../assets/suite/marketing.webp';
import logoMessenger from '../../assets/suite/messenger.webp';
import logoProvider from '../../assets/suite/provider.webp';
import photoBooks from '../../assets/apps-photos/books.webp';
import photoPeople from '../../assets/story/partner.webp';
import photoManager from '../../assets/apps-photos/manager.webp';
import photoMarketing from '../../assets/apps-photos/marketing.webp';
import photoMessenger from '../../assets/apps-photos/messenger.webp';
import photoProvider from '../../assets/apps-photos/provider.webp';
import photoPay from '../../assets/apps-photos/pay.webp';
import './business.css';

// The Suite apps that had no card under "Our Products" yet. Same card shape as the others (logo, line, open button,
// lead, key features), with a real photograph of the work it does on a graded, slowly moving stage.

export const SUITE_PRODUCTS = {
  books: {
    name: 'Magizhchi Books', photo: photoBooks, focus: '52% 55%', photoLabel: 'An accounts desk with the profit and loss on the screen, invoices and a calculator', logo: logoBooks, url: 'https://books.magizhchi.software',
    line: 'Accounts that keep themselves: every book, every statement, GST ready.',
    bg: '#EAF8EF', bg2: '#D6F2E0', accent: '#15803D', room: '#0B2219', light: '#86EFAC',
    lead: 'Day book, journal, ledgers, trial balance, trading account, profit and loss and the balance sheet, with every subsidiary book, built from the vouchers you post.',
    body: 'Invoices, payments, bank and petty cash in one place. Sales from your business apps land in the books by themselves, and the Collections screen shows every rupee still to come in, customer by customer.',
    features: [
      ['All the books', ['Day book, cash and bank books', 'Purchase, sales and returns books', 'Bills receivable and payable']],
      ['Statements', ['Trial balance and trading account', 'Profit and loss, balance sheet', 'Print or Excel, in Tamil or English']],
      ['Collections and money due', ['Pending amount per customer', 'Ask PA what is due this week', 'A round sheet for the collector']],
      ['GST and invoices', ['GST invoices and returns data', 'Payments matched to invoices', 'UPI QR on the invoice']],
      ['Approvals', ['Vouchers go for approval first', 'Senior staff and owner levels', 'Day close locks the day']],
      ['Works with the suite', ['Pawn and finance entries arrive by themselves', 'Follow-ups for dues in CRM', 'Numbers in Manager and PA']],
    ],
  },
  people: {
    name: 'Magizhchi People', photo: photoPeople, focus: '45% 50%', photoLabel: 'A manager welcoming a new staff member with a handshake', logo: logoPeople, url: 'https://people.magizhchi.software',
    line: 'Your staff, from the interview to the last payslip.',
    bg: '#E6F7F2', bg2: '#D2F0E6', accent: '#047857', room: '#0C2418', light: '#A7F3D0',
    lead: 'Hiring, joining, attendance, leave, payroll, payslips, letters and the day someone leaves, for every branch and company of your business.',
    body: 'Staff check in from their phone at the branch, leave goes to the right person to approve, and the month\'s payroll runs with PF, ESI and advances worked out. Letters print in Tamil or English.',
    features: [
      ['Hiring', ['Vacancies, candidates, interview rounds', 'Call letters and offer letters', 'Joining checklist']],
      ['Attendance and leave', ['Check-in from the phone at the branch', 'Leave approved by the right person', 'Working hours per branch']],
      ['Payroll', ['Monthly pay run with PF and ESI', 'Advances and loans with limits', 'Payslips on the staff\'s phone']],
      ['Letters', ['Offer, promotion, transfer, increment', 'Relieving and experience letters', 'Tamil or English']],
      ['Performance', ['Key responsibilities per designation', 'Targets per person', 'A monthly scorecard']],
      ['Works with the suite', ['One Magizhchi ID per person', 'Expense claims become Books entries', 'Your team in PA and Manager']],
    ],
  },
  manager: {
    name: 'Magizhchi Manager', photo: photoManager, focus: '35% 50%', photoLabel: 'An owner\'s office with the sales of every branch on a wall screen and approvals on a tablet', logo: logoManager, url: 'https://manager.magizhchi.software',
    line: 'The owner\'s control room: every business, branch and number on one screen.',
    bg: '#FFF3E2', bg2: '#FFE6C7', accent: '#B45309', room: '#2A1206', light: '#FFC46B',
    lead: 'Set up your business once: companies, branches, departments, designations and who may use which app. Then run it from here.',
    body: 'Approvals from every app in one inbox, licences and GST dates before they are due, each branch\'s numbers side by side, your team\'s duties and work, and the messages every app sends to customers.',
    features: [
      ['One setup', ['Companies, branches, departments', 'Designations and access packs', 'Set once, used by every app']],
      ['Approvals', ['Leave, expenses, discounts, vouchers', 'Decide from one inbox', 'Routed by your limits']],
      ['Numbers', ['Sales, collections, staff per branch', 'Compare with last month', 'Every company of your business']],
      ['Team and work', ['Duties and batches for each person', 'Tasks, who is on what', 'Escalations when work is late']],
      ['Messages', ['Which messages go to customers', 'WhatsApp, SMS or email', 'Tamil, English or both']],
      ['Due dates', ['Licences and renewals', 'GST, PF and ESI dates', 'Reminders before they are due']],
    ],
  },
  marketing: {
    name: 'Magizhchi Marketing', photo: photoMarketing, focus: '55% 45%', photoLabel: 'A shop owner filming a reel of her saree shop', logo: logoMarketing, url: 'https://marketing.magizhchi.software',
    line: 'One reel to every platform, and offers on WhatsApp to the people who said yes.',
    bg: '#FFEFE6', bg2: '#FFDCC9', accent: '#C2410C', room: '#2A0F04', light: '#FF8A3D',
    lead: 'Post one reel or poster to Instagram, Facebook, YouTube and more in one click, see how it did by area and audience, and run ads from one form.',
    body: 'Send WhatsApp offers to your customers and CRM leads who agreed to hear from you, with STOP honoured everywhere. Every ad waits for the owner\'s approval before a rupee is spent.',
    features: [
      ['Post everywhere', ['One reel to every platform', 'Captions in Tamil and English', 'Your logo and end card added']],
      ['Posters and festivals', ['Posters, carousels and stories', 'Festival drafts ready in advance', 'Your brand colours']],
      ['WhatsApp offers', ['Lists with each person\'s yes', 'Sign-up page and QR code', 'STOP works across the business']],
      ['Ads', ['Meta and Google ads from one form', 'The owner approves every spend', 'Leads go straight to CRM']],
      ['Video Studio with AI voice and music', ['Play all scenes before you post', 'Tamil and English words in one caption', 'Rebuild a reel and the post takes it']],
      ['Works with the suite', ['Audiences from CRM', 'Media kept in Box', 'Ad spend booked in Books']],
    ],
  },
  messenger: {
    name: 'Magizhchi Messenger', photo: photoMessenger, focus: '45% 55%', photoLabel: 'A sales team\'s group chat open on a phone and a laptop in an office', logo: logoMessenger, url: 'https://messenger.magizhchi.software',
    line: 'Chat for your team, inside every app.',
    bg: '#FFF0F0', bg2: '#FFDCDC', accent: '#DC2626', room: '#0A1E2A', light: '#7DD3FC',
    lead: 'Chats and groups for your team and each branch, with photos, voice notes and files, on the web, Windows and Android.',
    body: 'The chat bubble sits in every Magizhchi app, so a branch can ask the head office without leaving the counter. Personal chats stay personal and are never counted at work.',
    features: [
      ['Chats and groups', ['One-to-one and group chats', 'Company and branch groups', 'Ticks for sent and read']],
      ['Photos and voice', ['Fast photo sending', 'Voice notes', 'Files opened in the viewer']],
      ['Everywhere', ['Web, Windows and Android', 'A chat bubble in every app', 'Works when the network is slow']],
      ['My team', ['Staff list with designations', 'Company files', 'Notices from the office']],
      ['Calls', ['Call or video through Meet', 'Ring a person or the team', 'Leave a message if missed']],
      ['Private', ['Personal chats stay yours', 'One Magizhchi ID', 'Sign out lost devices']],
    ],
  },
  provider: {
    name: 'Magizhchi Provider', photo: photoProvider, focus: '45% 55%', photoLabel: 'A phone with a bill message and a laptop listing the messages delivered', logo: logoProvider, url: 'https://provider.magizhchi.software',
    line: 'WhatsApp, SMS and email for every app, from one wallet.',
    bg: '#F0EFFF', bg2: '#E0DDFF', accent: '#4F46E5', room: '#151236', light: '#C4B5FD',
    lead: 'Every receipt, reminder and notice your apps send to customers and staff goes out through Provider, on WhatsApp first, then SMS or email.',
    body: 'Your business\'s own WhatsApp number, approved templates in Tamil and English, quiet hours at night, and one wallet that shows what every message cost.',
    features: [
      ['WhatsApp', ['Your own business number', 'Templates in Tamil and English', 'Delivered and read reports']],
      ['SMS and email', ['SMS when WhatsApp is not possible', 'Email with attachments', 'One send for every app']],
      ['One wallet', ['Pay as you go', 'Cost of every message shown', 'Low-balance warning']],
      ['Rules', ['Quiet hours at night', 'STOP honoured everywhere', 'Settings by company and branch']],
      ['For every app', ['Pawn receipts and reminders', 'Payslips and letters', 'Invoices and payment notes']],
      ['For developers', ['One API for all three', 'Webhooks for replies', 'Test before you send']],
    ],
  },
  pay: {
    name: 'Magizhchi Pay', photo: photoPay, focus: '48% 55%', photoLabel: 'A shop counter with a scan and pay card, a phone showing Paid and the printed bill', mono: 'Pay', url: 'https://account.magizhchi.software',
    line: 'Get paid by UPI QR, checked by your staff, or by card.',
    bg: '#FFEEF3', bg2: '#FFD9E4', accent: '#E11D48', room: '#2A0614', light: '#FDA4AF',
    lead: 'Show a UPI QR on any bill or link. The customer pays, enters the UTR, and your staff check and approve it. Nothing is marked paid without proof.',
    body: 'The money goes straight to your own bank account, never through us. Add card payments through your own Razorpay account if you want them.',
    features: [
      ['UPI QR', ['A QR on every bill and link', 'Your own UPI ID', 'No fee from us']],
      ['Checked by staff', ['Customer enters the UTR', 'Staff approve or reject', 'Each UTR used only once']],
      ['Cards too', ['Your own Razorpay account', 'Turn on when you want it', 'Same screen for both']],
      ['Payment links', ['Send a link on WhatsApp', 'Your business name and logo', 'Paid shows in the app']],
      ['Per business', ['Choose the way for each business', 'Branch accounts if you want', 'Set once in Manager']],
      ['Works with the suite', ['Books knows when an invoice is paid', 'Pawn interest paid from home', 'Receipts by Provider']],
    ],
  },
};

function ProductCard({ id, p }) {
  return (
    <motion.div
      id={`product-${id}`}
      initial={false}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      style={{
        background: `linear-gradient(135deg, ${p.bg} 0%, ${p.bg2} 100%)`,
        color: '#1B1410', borderRadius: 28, padding: 'clamp(20px, 4vw, 40px)', marginBottom: 40,
        boxShadow: '0 1px 0 rgba(255,255,255,.9) inset, 0 30px 60px -34px rgba(60,30,10,.4)', width: '100%', boxSizing: 'border-box', scrollMarginTop: 90,
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: 'clamp(20px, 4vw, 40px)', alignItems: 'stretch' }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28, flexWrap: 'wrap' }}>
            <div data-fly-dest style={{ background: '#fff', borderRadius: 22, boxShadow: '0 14px 24px -12px rgba(40,20,10,.5)', width: 96, height: 96, flexShrink: 0, overflow: 'hidden', display: 'grid', placeItems: 'center' }}>
              {p.logo
                ? <img src={p.logo} alt={`${p.name} logo`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 28, color: '#fff', background: '#E11D48', width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>{p.mono}</span>}
            </div>
            <div style={{ flex: '1 1 min-content', minWidth: 200 }}>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, margin: '0 0 8px', color: '#0F2747' }}>{p.name}</h3>
              <p style={{ color: p.accent, fontSize: 16, fontWeight: 700, margin: 0 }}>{p.line}</p>
            </div>
            <a
              href={p.url} target="_blank" rel="noopener noreferrer" className="biz-btn"
              style={{ background: p.accent, color: '#fff', fontSize: 15, padding: '12px 24px' }}
            >
              Open {p.name.replace('Magizhchi ', '')} →
            </a>
          </div>
          <div style={{ background: 'rgba(255,255,255,.75)', borderRadius: 18, padding: 24 }}>
            <p style={{ fontSize: 17, color: '#1B1410', lineHeight: 1.65, fontWeight: 700, margin: '0 0 14px' }}>{p.lead}</p>
            <p style={{ fontSize: 16, color: '#4B3B30', lineHeight: 1.65, margin: 0 }}>{p.body}</p>
          </div>
        </div>
        <div style={{ minHeight: 360 }}>
          <Stage photo={p.photo} focus={p.focus} light={p.light} room={p.room} label={p.photoLabel} />
        </div>
      </div>

      <h4 style={{ fontSize: 24, fontWeight: 800, color: '#1B1410', margin: '40px 0 20px' }}>Key features</h4>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
        {p.features.map(([title, points], i) => (
          <motion.div
            key={title}
            initial={{ y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: 'easeOut' }}
            whileHover={{ y: -3 }}
            style={{ background: '#fff', borderRadius: 18, padding: 20, boxShadow: '0 16px 30px -24px rgba(60,30,10,.45)' }}
          >
            <h5 style={{ fontSize: 17, fontWeight: 800, color: p.accent, margin: '0 0 10px' }}>{title}</h5>
            <ul style={{ margin: 0, paddingLeft: 20, color: '#4B3B30', fontSize: 15, lineHeight: 1.6 }}>
              {points.map((pt) => <li key={pt} style={{ marginBottom: 4 }}>{pt}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function SuiteProducts({ only }) {
  return only.map((id) => <ProductCard key={id} id={id} p={SUITE_PRODUCTS[id]} />);
}
