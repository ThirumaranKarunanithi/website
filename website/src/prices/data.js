// Prices, in one place: the home page and the prices page both read the Suite bundles from here.
// Every amount is before GST.
export const BUNDLES = [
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

// Business apps (MRP). Offline: [price once, Care a year from year two]. Online: setup once, then monthly or yearly.
const SHOP = {
  off: { g: [24999, 4999], b: [49999, 7499], a: [99999, 9999] },
  on: { g: { setup: 24999, mo: 699, yr: 6999, first: true }, b: { setup: 29999, mo: 1999, yr: 19999 }, a: { setup: 49999, mo: 2999, yr: 29999 } },
  per: 'per branch',
};
export const APPS = [
  { id: 'pawn', name: 'Pawnbroking', line: 'Loans, interest, receipts, redemption and day book.', photos: 'ornament and customer photos', ...SHOP },
  { id: 'finance', name: 'Daily Finance', line: 'Daily collections, ledger, due list and collection sheet.', photos: 'customer photos and documents', ...SHOP },
  { id: 'parking', name: 'Car Parking', line: 'Bays, customers, rent, gates and day close.', per: 'per car park',
    on: { g: { setup: 24999, yr: 6999, first: true }, b: { setup: 29999, yr: 19999, first: true }, a: { setup: 49999, yr: 29999, first: true } } },
  // Magizhchi Agency, owner 23-12-2026, prices of 26-12-2026. Counted by clients, not branches; Gamma has no setup charge.
  { id: 'agency', name: 'Marketing Agency', line: 'For digital marketing agencies: clients, posts, approvals, reports and GST bills.',
    on: { g: { setup: 0, mo: 1499, yr: 14990 }, b: { setup: 9999, mo: 3999, yr: 39990 }, a: { setup: 24999, mo: 9999, yr: 99990 } } },
];

// Suite apps on their own. A null price means the app is only sold inside a bundle or on request.
export const SINGLES = [
  { id: 'pa', name: 'Magizhchi PA', does: 'Your assistant, for a team', price: 'from ₹1,499 a month', bundle: 'Pro' },
  { id: 'crm', name: 'CRM', does: 'Sales and leads', price: '₹1,499 a month', bundle: 'Business' },
  { id: 'books', name: 'Books', does: 'Accounts', price: '₹1,499 a month', bundle: 'Business' },
  { id: 'people', name: 'People', does: 'Staff and payroll', price: '₹1,499 a month', bundle: 'Business' },
  { id: 'marketing', name: 'Marketing', does: 'Reels and offers', price: '₹1,999 a month', more: 'Ad spend and messages at cost', bundle: 'Pro' },
  { id: 'manager', name: 'Manager', does: "The owner's control room", price: 'In the Business bundle', bundle: 'Business' },
  { id: 'meet', name: 'Meet', does: 'Video rooms', price: '₹999 a month' },
  { id: 'forms', name: 'Forms', does: 'Collect answers', price: '₹499 a month', bundle: 'Starter' },
  { id: 'data', name: 'Data', does: 'Paper into Excel', price: '₹499 for 1,000 pages', bundle: 'Pro' },
  { id: 'box', name: 'Box', does: 'Cloud files', price: '5 GB free', more: '₹299 for each 100 GB more', bundle: 'Starter' },
  { id: 'messenger', name: 'Messenger', does: 'Team chat', price: 'Free', bundle: 'Starter' },
  { id: 'id', name: 'Magizhchi ID', does: 'One account for every app', price: 'Free', bundle: 'Starter' },
  { id: 'provider', name: 'Provider', does: 'WhatsApp, SMS and email', price: "Meta's price plus 15%", more: 'Paid from your own wallet' },
  { id: 'maillook', name: 'MailLook', does: 'Email', price: 'Ask us' },
];
