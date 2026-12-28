// Everything we sell, in one list: the business apps for each trade, then the Suite in three tiers
// (the assistant on top, one app per department, then the tools every department uses).
// Each entry's id is the element its details live in, so an icon can fly there.
import { upright } from '../../journey/rooms';
import logoFinance from '../../assets/logo-daily-finance.webp';
import logoParking from '../../assets/logo-parking.webp';
import logoAgency from '../../assets/logo-agency.webp';
import logoPa from '../../assets/logo-magizhchi-pa.webp';
import logoMeet from '../../assets/logo-magizhchi-meet.webp';
import logoCrm from '../../assets/logo-crm.webp';
import logoForms from '../../assets/logo-magizhchi-forms.webp';
import logoMail from '../../assets/logo-magizhchi-maillook.webp';
import logoBox from '../../assets/logo-magizhchi-box.webp';
import logoData from '../../assets/logo-magizhchi-data.webp';
import logoId from '../../assets/logo-magizhchi-id.webp';
import logoBooks from '../../assets/suite/books.webp';
import logoPeople from '../../assets/suite/people.webp';
import logoManager from '../../assets/suite/manager.webp';
import logoMarketing from '../../assets/suite/marketing.webp';
import logoMessenger from '../../assets/suite/messenger.webp';
import logoProvider from '../../assets/suite/provider.webp';

const tile = (name) => { const p = upright(name); return { photo: p.src, photoSet: p.srcSet }; };

export const BUSINESS_APPS = [
  { id: 'app-pawn', focus: '50% 50%', name: 'Pawnbroking', line: 'Loans against gold and silver', ...tile('pawn'), status: 'Live' },
  { id: 'app-finance', focus: '50% 50%', name: 'Daily Finance', line: 'Daily collection loans', ...tile('finance'), badge: logoFinance, status: 'Live' },
  { id: 'app-parking', focus: '50% 50%', name: 'Car Parking', line: 'For car parks that rent by the month', ...tile('parking'), badge: logoParking, status: 'Live' },
  { id: 'app-agency', focus: '50% 60%', name: 'Marketing Agency', line: 'For digital marketing agencies', ...tile('agency'), badge: logoAgency, status: 'Live' },
];

export const SUITE_TIERS = [
  {
    key: 'assistant',
    title: 'Your assistant',
    note: 'On top of every app',
    tint: '#F58A07',
    apps: [{ id: 'product-pa', name: 'Magizhchi PA', tag: 'Your wish, done', logo: logoPa }],
  },
  {
    key: 'departments',
    title: 'Department apps',
    note: 'One app for each part of your business',
    tint: '#7C3AED',
    apps: [
      { id: 'product-marketing', name: 'Marketing', tag: 'Reels and offers', logo: logoMarketing },
      { id: 'product-crm', name: 'CRM', tag: 'Sales', logo: logoCrm },
      { id: 'product-books', name: 'Books', tag: 'Accounts', logo: logoBooks },
      { id: 'product-people', name: 'People', tag: 'Staff and payroll', logo: logoPeople },
      { id: 'product-manager', name: 'Manager', tag: 'Control room', logo: logoManager },
    ],
  },
  {
    key: 'tools',
    title: 'Tools',
    note: 'Used by every department',
    tint: '#0EA5E9',
    apps: [
      { id: 'product-meet', name: 'Meet', tag: 'Video rooms', logo: logoMeet },
      { id: 'product-forms', name: 'Forms', tag: 'Collect', logo: logoForms },
      { id: 'product-maillook', name: 'MailLook', tag: 'Email', logo: logoMail },
      { id: 'product-messenger', name: 'Messenger', tag: 'Team chat', logo: logoMessenger },
      { id: 'product-box', name: 'Box', tag: 'Cloud files', logo: logoBox },
      { id: 'product-data', name: 'Data', tag: 'AI files', logo: logoData },
      { id: 'product-provider', name: 'Provider', tag: 'WhatsApp, SMS, email', logo: logoProvider },
      { id: 'product-id', name: 'Magizhchi ID', tag: 'One account', logo: logoId },
    ],
  },
];
