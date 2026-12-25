// What the story shows. Every step is something the apps do today; people and amounts are a sample.
import pawn from '../assets/trades/in-pawn.webp';
import finance from '../assets/trades/in-finance.webp';
import parking from '../assets/trades/parking-3d.webp';
import agency from '../assets/trades/agency-3d.webp';
import jewellery from '../assets/trades/in-jewellery.webp';
import restaurant from '../assets/trades/in-restaurant.webp';
import retail from '../assets/trades/in-retail.webp';
import academy from '../assets/trades/in-academy.webp';
import dental from '../assets/trades/in-dental.webp';
import logistics from '../assets/trades/in-logistics.webp';
import hotel from '../assets/trades/next-lobby.webp';
import marketingPhoto from '../assets/apps-photos/marketing.webp';
import crmPhoto from '../assets/apps-photos/crm.webp';
import booksPhoto from '../assets/apps-photos/books.webp';
import peoplePhoto from '../assets/story/noon.webp';
import managerPhoto from '../assets/apps-photos/manager.webp';
import logoMarketing from '../assets/suite/marketing.webp';
import logoCrm from '../assets/logo-crm.webp';
import logoBooks from '../assets/suite/books.webp';
import logoPeople from '../assets/suite/people.webp';
import logoManager from '../assets/suite/manager.webp';
import logoMeet from '../assets/logo-magizhchi-meet.webp';
import logoForms from '../assets/logo-magizhchi-forms.webp';
import logoMail from '../assets/logo-magizhchi-maillook.webp';
import logoMessenger from '../assets/suite/messenger.webp';
import logoBox from '../assets/logo-magizhchi-box.webp';
import logoData from '../assets/logo-magizhchi-data.webp';
import logoProvider from '../assets/suite/provider.webp';
import logoId from '../assets/logo-magizhchi-id.webp';

export const TRADES = [
  { name: 'Pawnbroking', live: true, photo: pawn, focus: '50% 50%' },
  { name: 'Daily Finance', live: true, photo: finance, focus: '35% 50%' },
  { name: 'Car Parking', live: true, photo: parking, focus: '70% 50%' },
  { name: 'Marketing Agency', live: true, photo: agency, focus: '30% 50%' },
  { name: 'Jewellery', photo: jewellery, focus: '45% 50%' },
  { name: 'Restaurant', photo: restaurant, focus: '50% 50%' },
  { name: 'Supermarket', photo: retail, focus: '40% 50%' },
  { name: 'Academy', photo: academy, focus: '75% 50%' },
  { name: 'Dental clinic', photo: dental, focus: '45% 50%' },
  { name: 'Logistics', photo: logistics, focus: '30% 50%' },
  { name: 'Hotel', photo: hotel, focus: '60% 50%' },
];

export const FRONTS = [
  { name: 'Marketing', logo: logoMarketing, photo: marketingPhoto, line: 'Makes your reels and posts', color: '#C2255C', focus: '35% 50%' },
  { name: 'CRM', logo: logoCrm, photo: crmPhoto, line: 'Follows up every enquiry', color: '#1D4ED8', focus: '48% 50%' },
  { name: 'Books', logo: logoBooks, photo: booksPhoto, line: 'Keeps the accounts, GST ready', color: '#15703A', focus: '52% 50%' },
  { name: 'People', logo: logoPeople, photo: peoplePhoto, line: 'Attendance, leave and salary', color: '#0F766E', focus: '55% 50%' },
  { name: 'Manager', logo: logoManager, photo: managerPhoto, line: 'Every branch on one screen', color: '#A34A07', focus: '10% 45%', stop: true },
];

export const TOOLS = [
  ['Meet', logoMeet], ['Forms', logoForms], ['MailLook', logoMail], ['Messenger', logoMessenger],
  ['Box', logoBox], ['Data', logoData], ['Provider', logoProvider], ['Magizhchi ID', logoId],
];

// The three live trades, each with the paper its own counter gives and the WhatsApp message its customer gets.
export const BILLS = {
  finance: {
    tab: ['Daily Finance', 'தின வசூல்'], shop: 'Magizhchi Finance', id: 'DF-318', amount: '₹500',
    en: { no: 'Account', date: '23-12-2026', rows: [['Name', 'Krishna'], ['Collected by', 'Line 2'], ['Loan', '₹50,000'], ['Paid so far', '₹45,500']], big: ["Today's collection", 'Five hundred rupees'], last: ['Still to pay', '₹4,500'],
      msg: 'Hello Krishna, Magizhchi Finance has received your payment of ₹500 for account number DF-318. The balance still to pay is ₹4,500. Please keep this message as your record of the payment. Thank you.' },
    ta: { no: 'கணக்கு', date: '23-12-2026', rows: [['பெயர்', 'கிருஷ்ணா'], ['வசூல்', 'லைன் 2'], ['கடன்', '₹50,000'], ['இதுவரை செலுத்தியது', '₹45,500']], big: ['இன்றைய வசூல்', 'ஐந்நூறு ரூபாய்'], last: ['மீதம்', '₹4,500'],
      msg: 'வணக்கம் கிருஷ்ணா, கணக்கு எண் DF-318-க்காக நீங்கள் செலுத்திய ₹500 தொகையை Magizhchi Finance பெற்றுக்கொண்டது. இன்னும் செலுத்த வேண்டிய மீதத் தொகை: ₹4,500. நன்றி.' },
  },
  parking: {
    tab: ['Car Parking', 'கார் பார்க்கிங்'], shop: 'Magizhchi Parking', id: 'MP-207', amount: '₹2,300',
    en: { no: 'Bill no.', date: '01-01-2027', rows: [['Name', 'Krishna'], ['Car park', 'Anna Nagar'], ['Bay', 'A-12'], ['Month', 'January 2027']], big: ['To pay', 'Two thousand three hundred rupees'], last: ['Pay by UPI before', '5 January'],
      msg: 'Hello Krishna, this is Magizhchi Parking. Your parking bill for Jan 2027 (bay A-12, Anna Nagar) is ₹2,300, to be paid by 5 January 2027. Pay by UPI and see your bills on this page. Thank you.' },
    ta: { no: 'பில் எண்', date: '01-01-2027', rows: [['பெயர்', 'கிருஷ்ணா'], ['பார்க்கிங்', 'அண்ணா நகர்'], ['இட எண்', 'A-12'], ['மாதம்', 'ஜனவரி 2027']], big: ['கட்டணம்', 'இரண்டாயிரத்து முந்நூறு ரூபாய்'], last: ['UPI மூலம் செலுத்த', '5 ஜனவரி'],
      msg: 'வணக்கம் கிருஷ்ணா, இது Magizhchi Parking அனுப்பும் செய்தி. உங்கள் பார்க்கிங் இடம்: அண்ணா நகர், இட எண் A-12. இந்த மாதம் Jan 2027, கட்டணம் ₹2,300. 5 ஜனவரி 2027 தேதிக்குள் செலுத்தவும். நன்றி.' },
  },
  pawn: {
    tab: ['Pawnbroking', 'அடகு'], shop: 'Magizhchi Pawnbroking', id: 'PL-1042', amount: '₹1,25,000',
    en: { no: 'Bill no.', date: '23-12-2026', rows: [['Name', 'Krishna'], ['Article', 'Gold chain'], ['Gross weight', '24.350 g'], ['Net weight', '24.000 g']], big: ['Loan amount', 'One lakh twenty-five thousand rupees'], last: ['Interest, 1% a month', '₹1,250'],
      msg: 'Hello Krishna, this is a reminder from Magizhchi Pawnbroking. Interest of ₹1,250 on your loan PL-1042 is due on 23 January 2027. Please pay at the shop. Thank you.' },
    ta: { no: 'பில் எண்', date: '23-12-2026', rows: [['பெயர்', 'கிருஷ்ணா'], ['பொருள்', 'தங்கச் சங்கிலி'], ['மொத்த எடை', '24.350 g'], ['நிகர எடை', '24.000 g']], big: ['கடன் தொகை', 'ஒரு லட்சத்து இருபத்தைந்தாயிரம் ரூபாய்'], last: ['வட்டி, மாதம் 1%', '₹1,250'],
      msg: 'வணக்கம் கிருஷ்ணா, Magizhchi Pawnbroking நிறுவனத்தின் நினைவூட்டல். உங்கள் கடன் PL-1042-க்கான வட்டி ₹1,250, 23 ஜனவரி 2027 அன்று செலுத்த வேண்டும். கடையில் வந்து செலுத்தவும். நன்றி.' },
  },
};

export const WISHES = [
  { app: 'Books', en: ['Who has to pay me this week?', '7 customers, ₹84,500 in all. The biggest is ₹22,000.'], ta: ['இந்த வாரம் யார் பணம் தர வேண்டும்?', '7 வாடிக்கையாளர்கள், மொத்தம் ₹84,500. அதிகபட்சம் ₹22,000.'] },
  { app: 'People', en: ["Approve Karthik's leave on Friday", "Done. Karthik's leave on Friday is approved."], ta: ['வெள்ளிக்கிழமை கார்த்திக் லீவுக்கு அனுமதி கொடு', 'முடிந்தது. கார்த்திக்கின் வெள்ளிக்கிழமை விடுப்பு அனுமதிக்கப்பட்டது.'] },
  { app: 'CRM', en: ['Any new enquiries today?', '5 new ones. 2 of them are waiting for a call.'], ta: ['இன்று புது விசாரணை வந்ததா?', '5 புதியவை வந்துள்ளன. 2 பேர் உங்கள் அழைப்புக்குக் காத்திருக்கிறார்கள்.'] },
  { app: 'Meet', en: ['Set up a team meeting at 5', 'Done. The Meet room is ready for 5:00 PM.'], ta: ['மாலை 5 மணிக்கு டீம் மீட்டிங் வை', 'முடிந்தது. மாலை 5:00 மணிக்கு Meet அறை தயார்.'] },
];

export const CLOCK = [
  ['6:00 AM', 'The shutter goes up'],
  ['9:30 AM', 'Customers at the counter'],
  ['1:00 PM', 'The message goes out'],
  ['4:00 PM', 'Every department at work'],
  ['8:30 PM', 'Ask, and it is done'],
];
