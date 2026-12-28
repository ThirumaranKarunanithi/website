import { motion } from 'framer-motion';
import { useNear } from '../../hooks/useNear';
import { SUITE_PRODUCTS } from './SuiteProducts';
import { upright } from '../../journey/rooms';
import paLogo from '../../assets/logo-magizhchi-pa.webp';
import paHero from '../../assets/pa-hero.webp';
import crmLogo from '../../assets/logo-crm.webp';
import crmImage from '../../assets/apps-photos/crm.webp';
import meetLogo from '../../assets/logo-magizhchi-meet.webp';
import meetImage from '../../assets/trades/in-academy.webp';
import formsLogo from '../../assets/logo-magizhchi-forms.webp';
import formsImage from '../../assets/img_magizhchi_forms.webp';
import maillookLogo from '../../assets/logo-magizhchi-maillook.webp';
import maillookImage from '../../assets/img_magizhchi_maillook.webp';
import boxLogo from '../../assets/logo-magizhchi-box.webp';
import boxImage from '../../assets/apps-photos/box.webp';
import dataLogo from '../../assets/logo-magizhchi-data.webp';
import dataImage from '../../assets/apps-photos/data.webp';
import idLogo from '../../assets/logo-magizhchi-id.webp';
import dbLogo from '../../assets/logo-db-communicator.webp';
import dbImage from '../../assets/apps-photos/db.webp';

// Every Suite app as one compact card: picture, logo and name, one line, one paragraph, six things it does,
// and the button to open it. Order follows the Suite: the assistant, the department apps, then the tools.

// Magizhchi DB Communicator: desktop installer download. Bump ONLY this version when a new installer is
// published, then upload the matching .exe to public_html/downloads/ on Hostinger (filename must match exactly).
const DB_COMMUNICATOR_VERSION = '0.2.7';
const DB_COMMUNICATOR_FILE = `MagizhchiDBCommunicator-Setup-${DB_COMMUNICATOR_VERSION}.exe`;
const DB_COMMUNICATOR_DOWNLOAD_URL = `/downloads/${DB_COMMUNICATOR_FILE}`;

const fromSuite = (key) => {
  const p = SUITE_PRODUCTS[key];
  return {
    key, name: p.name, line: p.line, lead: p.lead, url: p.url, accent: p.accent, tint: p.bg,
    logo: p.logo, mono: p.mono, photo: p.photo, focus: p.focus, label: p.photoLabel,
    features: p.features.map(([title]) => title),
  };
};

// what each app's room shows, for people who cannot see it
const ROOM_LABEL = {
  marketing: "A rose suede studio with a screen of posts, a camera and a megaphone",
  crm: "A royal blue suede office with the enquiry board on the wall and a headset on the desk",
  books: "A green suede library with ledgers, a brass balance and a reading lamp",
  people: "A teal suede reception with an armchair, a brass time clock and its cards",
  manager: "An owner's office in amber suede with the numbers of every branch on the wall",
  meet: "A teal suede meeting room with a class of nine on the wall screen and a round table",
  forms: "A terracotta suede office with one great form on the wall, its answers ticked in gold",
  maillook: "A raspberry suede post room with a letter in every pigeonhole and a sealed one on the desk",
  messenger: "A red suede lounge with two armchairs, a phone and two speech bubbles in lacquer",
  box: "A navy suede vault room with brass lockers and three lacquer file boxes",
  data: "A green suede office with a paper bill under a magnifier and its table on the screen",
  provider: "An indigo suede gallery with a chat bubble, a letter and a phone on stone stands",
  pay: "A rose suede shop counter with a scan and pay card, a phone and a gold tick on the wall",
  id: "An orange and ivory suede hall with one tall golden key on a round stage",
  db: "A slate blue suede room with three stores of data on stone stands and a laptop"
};

const PRODUCTS = [
  {
    key: 'pa', name: 'Magizhchi PA', line: 'Your wish, done.', accent: '#C2410C', tint: '#FFF1E2',
    lead: 'Tell Magizhchi PA what you want, by voice or text, and it gets done across all your Magizhchi apps. The owner opens one app and sees the whole company.',
    url: 'https://pa.magizhchi.software', logo: paLogo, photo: paHero, focus: '50% 50%', contain: true, dark: true,
    label: 'The Magizhchi PA genie lamp',
    features: ['Voice, camera or text, in Tamil or English', 'Waits while you think, asks only for what is missing', 'Your own Home: hide or show any card with one sentence', 'Knows every business, branch and building you run', 'Approve requests right there', 'Morning and evening summaries'],
    second: { label: 'Get the apps', url: 'https://pa.magizhchi.software/download' },
  },
  fromSuite('marketing'),
  {
    key: 'crm', name: 'Magizhchi CRM', line: 'Every enquiry, from the first call to the last payment.', accent: '#1D4ED8', tint: '#E8F0FF',
    lead: 'Capture leads from your website, forms or Excel, give each to the right person and never miss a follow-up. Won customers move on to onboarding, instalments and collections.',
    url: 'https://crmapp.magizhchi.software', logo: crmLogo, photo: crmImage, focus: '50% 55%', label: 'A sales desk with the enquiry board on the screen, a headset and a ringing phone',
    features: ['Lead capture and pipeline', 'Auto-assign to your team', 'Follow-ups with a loud alarm', 'Onboarding, instalments, collections', 'Live dashboards', 'Teams and departments'],
  },
  fromSuite('books'),
  fromSuite('people'),
  fromSuite('manager'),
  {
    key: 'meet', name: 'Magizhchi Meet', line: 'Video rooms that run your classes and your team.', accent: '#0E7490', tint: '#E2F5F8',
    lead: 'Classrooms with homework, grades and attendance, team rooms with standups, and calls that ring like a phone. AI watches exams, and the desktop app blocks screen recording.',
    url: 'https://meet.magizhchi.software', logo: meetLogo, photo: meetImage, focus: '78% 40%', label: 'A mentor teaching a class',
    features: ['Secure rooms for every team', 'AI exam proctoring', 'Classroom hub and whiteboard', 'Calls that ring like a phone', 'Owners run every room in their buildings', 'Web, Windows and Android'],
  },
  {
    key: 'forms', name: 'Magizhchi Forms', line: 'Forms that run your process, up to the last approval.', accent: '#C2410C', tint: '#FFF0E6',
    lead: 'Build a form in your own colours, share the link, and let each answer do the next job: a lead in CRM, a room in Meet, an invoice in Books.',
    url: 'https://forms.magizhchi.software', logo: formsLogo, photo: formsImage, focus: '50% 50%', label: 'A form being filled on a laptop',
    features: ['Build without code', 'Your look and your logo', 'Approvals built in', 'Works with the suite', 'Your data, your place', 'Share and export'],
  },
  {
    key: 'maillook', name: 'Magizhchi MailLook', line: 'One calm inbox for every mailbox you have.', accent: '#BE185D', tint: '#FDECF3',
    lead: 'Company mail, Gmail and Outlook in one inbox, sorted into Needs me, For my info and Can wait. AI suggests replies in your tone and translates between Tamil and English.',
    url: 'https://maillook.magizhchi.software', logo: maillookLogo, photo: maillookImage, focus: '50% 50%', label: 'The MailLook inbox',
    features: ['Sorted for you', 'Replies in your own tone', 'Tamil and English', 'Undo any send', 'Send later at the right time', 'Attachments saved to Box'],
  },
  fromSuite('messenger'),
  {
    key: 'box', name: 'Magizhchi Box', line: 'Your business files, safe in the cloud.', accent: '#1D4ED8', tint: '#E8F0FF',
    lead: 'Store and open your files from anywhere, only on the devices you allow. Files from every Magizhchi app are kept here for you.',
    url: 'https://boxapp.magizhchi.software', logo: boxLogo, photo: boxImage, focus: '40% 45%', label: 'The same folders on an office screen and on a phone',
    features: ['Only your approved devices', 'Cloud file storage', 'Folders that stay organised', 'Fast uploads and downloads', 'Private and protected', 'Files from every app'],
  },
  {
    key: 'data', name: 'Magizhchi Data', line: 'Any file in, any format out, read by AI.', accent: '#0F766E', tint: '#E3F6F3',
    lead: 'Upload a photo, PDF, Word or Excel file, even handwriting. AI reads it, you change it by asking, and export it to Excel, PDF, Word or an image.',
    url: 'https://datas.magizhchi.software', logo: dataLogo, photo: dataImage, focus: '50% 50%', label: 'A phone scanning a paper bill, and the same bill as a table on a laptop',
    features: ['Reads any layout, handwriting too', 'Edit by asking', 'Posters from business templates', 'Export to Excel, PDF, Word', 'Tables, bills and ID cards', 'Saved safely in Box'],
  },
  fromSuite('provider'),
  fromSuite('pay'),
  {
    key: 'id', name: 'Magizhchi ID', line: 'One account and one password for every Magizhchi app.', accent: '#BE123C', tint: '#FFFFFF',
    lead: 'Create your Magizhchi ID once and use it everywhere. Change or reset your password in one place and it works across the whole suite.',
    url: 'https://accounts.magizhchi.software', logo: idLogo, photo: idLogo, contain: true, label: 'The Magizhchi ID logo',
    features: ['One sign-in for every app', 'All your apps in one place', 'Security checkup', 'Every sign-in listed', 'Passwords kept safe', 'Easy recovery by email'],
  },
  {
    key: 'db', name: 'Magizhchi DB Communicator', line: 'Talk to your databases in plain English.', accent: '#334155', tint: '#EEF1F5',
    lead: 'Ask a question and get the right SQL for PostgreSQL, MySQL, SQL Server, Oracle, SQLite, MongoDB, Redis or CouchDB. The AI runs on your computer, so your data never leaves it.',
    url: DB_COMMUNICATOR_DOWNLOAD_URL, download: DB_COMMUNICATOR_FILE, button: 'Download for Windows', logo: dbLogo, photo: dbImage, focus: '50% 50%', label: 'Two screens with joined database tables and a list of results',
    features: ['Plain English to SQL', 'Eight kinds of database', 'Runs on your computer', 'Safety checks before changes', 'Reads your schema', 'Windows desktop app'],
  },
];

function trackDownload() {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'download', {
      item_name: 'magizhchi_db_communicator', item_version: DB_COMMUNICATOR_VERSION, file_name: DB_COMMUNICATOR_FILE, platform: 'windows',
    });
  }
}

function Card({ p, i }) {
  const own = p.key === 'pa' ? {} : upright(p.key); // each app's own room; its picture until now where there is none
  const [ref, near] = useNear(900);
  const short = p.name.replace('Magizhchi ', '');
  return (
    <motion.article
      id={`product-${p.key}`}
      className="pc"
      style={{ '--accent': p.accent, '--tint': p.tint }}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: (i % 2) * 0.06 }}
    >
      <div ref={ref} data-fly-pic className={`pc-pic${own.src ? ' is-room' : ''}${p.contain && !own.src ? ' is-contain' : ''}${p.dark ? ' is-dark' : ''}`} role="img" aria-label={(own.src && ROOM_LABEL[p.key]) || p.label}>
        {near && <img src={own.src || p.photo} srcSet={own.srcSet} sizes={own.srcSet ? '(max-width: 860px) 92vw, 400px' : undefined} alt="" decoding="async" style={own.src ? undefined : { objectPosition: p.focus }} />}
      </div>
      <div className="pc-body">
        <div className="pc-head">
          <span className="pc-logo" data-fly-dest>
            {p.logo ? <img src={p.logo} alt={`${p.name} logo`} /> : <span className="pc-mono">{p.mono}</span>}
          </span>
          <div>
            <h3 className="pc-name">{p.name}</h3>
            <p className="pc-line">{p.line}</p>
          </div>
        </div>
        <p className="pc-lead">{p.lead}</p>
        <ul className="pc-feats">
          {p.features.slice(0, 6).map((f) => <li key={f}>{f}</li>)}
        </ul>
        <div className="pc-actions">
          {p.download ? (
            <a className="pc-btn" href={p.url} download={p.download} onClick={trackDownload}>{p.button} →</a>
          ) : (
            <a className="pc-btn" href={p.url} target="_blank" rel="noopener noreferrer">Open {short} →</a>
          )}
          {p.second && <a className="pc-btn pc-btn-quiet" href={p.second.url} target="_blank" rel="noopener noreferrer">{p.second.label}</a>}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductCards() {
  return (
    <div className="pc-list">
      {PRODUCTS.map((p, i) => <Card key={p.key} p={p} i={i} />)}
    </div>
  );
}
