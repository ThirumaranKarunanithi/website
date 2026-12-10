// Everything we sell, in one list: the business apps for each trade, then the Suite in three tiers
// (the assistant on top, one app per department, then the tools every department uses).
// Each entry's id is the element its details live in, so an icon can fly there.
import pawn from '../../assets/trades/in-pawn.jpg';
import finance from '../../assets/trades/in-finance.jpg';
import jewellery from '../../assets/trades/in-jewellery.jpg';
import parking from '../../assets/trades/in-parking.jpg';
import dental from '../../assets/trades/in-dental.jpg';
import academy from '../../assets/trades/in-academy.jpg';
import retail from '../../assets/trades/in-retail.jpg';
import logistics from '../../assets/trades/in-logistics.jpg';
import restaurant from '../../assets/trades/in-restaurant.jpg';
import logoPa from '../../assets/logo-magizhchi-pa.webp';
import logoMeet from '../../assets/logo-magizhchi-meet.png';
import logoCrm from '../../assets/logo-crm.png';
import logoForms from '../../assets/logo-magizhchi-forms.png';
import logoMail from '../../assets/logo-magizhchi-maillook.png';
import logoBox from '../../assets/logo-magizhchi-box.png';
import logoData from '../../assets/logo-magizhchi-data.png';
import logoId from '../../assets/logo-magizhchi-id.png';
import logoDb from '../../assets/logo-db-communicator.png';
import logoBooks from '../../assets/suite/books.png';
import logoPeople from '../../assets/suite/people.png';
import logoManager from '../../assets/suite/manager.png';
import logoMarketing from '../../assets/suite/marketing.png';
import logoMessenger from '../../assets/suite/messenger.png';
import logoProvider from '../../assets/suite/provider.webp';

export const BUSINESS_APPS = [
  { id: 'app-pawn', focus: '50% 50%', name: 'Pawnbroking', photo: pawn, status: 'Live' },
  { id: 'app-finance', focus: '50% 50%', name: 'Daily Finance', photo: finance, status: 'Soon' },
  { id: 'trade-jewellery', focus: '50% 50%', name: 'Jewellery', photo: jewellery, status: 'Coming' },
  { id: 'trade-parking', focus: '50% 50%', name: 'Car parking', photo: parking, status: 'Coming' },
  { id: 'trade-dental', focus: '50% 50%', name: 'Dental clinics', photo: dental, status: 'Coming' },
  { id: 'trade-academy', focus: '50% 50%', name: 'Academies', photo: academy, status: 'Coming' },
  { id: 'trade-retail', focus: '50% 50%', name: 'Retail billing', photo: retail, status: 'Coming' },
  { id: 'trade-logistics', focus: '50% 50%', name: 'Logistics', photo: logistics, status: 'Coming' },
  { id: 'trade-restaurant', focus: '50% 50%', name: 'Restaurants', photo: restaurant, status: 'Coming' },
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
