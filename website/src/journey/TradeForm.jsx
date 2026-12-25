import { useEffect, useRef, useState } from 'react';
import logoForms from '../assets/logo-magizhchi-forms.webp';

// "Tell us your trade": the answers go to the "Website enquiries" form in Magizhchi Forms, the same door the
// Contact form uses. That form belongs to the Magizhchi Software vertical, and Forms makes each answer a CRM lead.
// The field names are shared with the other Magizhchi websites: change them only together.
const FORMS_IN = 'https://form.magizhchi.software/in/vtg2y97rzc';
const PHONE = '+91 79049 96609';
const TRADES = ['Pawnbroking', 'Daily Finance', 'Car Parking', 'Marketing Agency', 'Jewellery', 'Restaurant', 'Supermarket', 'Academy', 'Dental clinic', 'Logistics', 'Hotel'];
const SHOPS = ['1', '2 to 5', '6 or more'];
const EMPTY = { name: '', phone: '', business: '', city: '', other: '', note: '', _honey: '' };

// `about` carries the plan the visitor was looking at (prices page): { trade, plan, mode, cycle, price }.
export default function TradeForm({ open, onClose, about, from = 'Tell us your trade' }) {
  const box = useRef(null);
  const [f, setF] = useState(EMPTY);
  const [trade, setTrade] = useState(about?.trade || '');
  const [shops, setShops] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | sent | failed
  const [why, setWhy] = useState('');
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  useEffect(() => {
    const d = box.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const digits = f.phone.replace(/\D/g, '').slice(-10);
  const mine = trade === 'Another trade' ? f.other.trim() : trade;
  const missing = f.name.trim().length < 2 ? 'your name' : digits.length !== 10 ? 'a 10-digit mobile number' : !mine ? 'your trade' : '';

  const title = !about ? 'Tell us your trade' : about.price ? `${about.trade} ${about.plan}` : 'Ask for your price';

  const send = async (e) => {
    e.preventDefault();
    if (missing || state === 'sending') return;
    setState('sending');
    const body = { site: 'magizhchi.software', name: f.name.trim(), business: f.business.trim(), city: f.city.trim(),
      phone: `+91 ${digits}`, email: '', wants: mine, mode: about?.mode || '', plan: about?.plan || '', branches: shops, cycle: about?.cycle || '', price_shown: about?.price || '',
      note: f.note.trim(), sent_by: from, _honey: f._honey };
    try {
      const res = await fetch(FORMS_IN, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok === true) setState('sent'); else { setWhy(res.status === 429 && out.error ? out.error : ''); setState('failed'); }
    } catch { setWhy(''); setState('failed'); }
  };

  const chips = (label, list, value, pick) => (
    <fieldset>
      <legend>{label}</legend>
      {list.map((n) => <button key={n} type="button" aria-pressed={value === n} onClick={() => pick(n)}>{n}</button>)}
    </fieldset>
  );

  return (
    <dialog ref={box} className="jr-form" aria-labelledby="jr-form-title" onClose={onClose} onClick={(e) => { if (e.target === box.current) onClose(); }}>
      <div>
        <header>
          <img src={logoForms} alt="" width="44" height="44" />
          <p>Magizhchi Forms</p>
          <button type="button" className="jr-form-x" onClick={onClose} aria-label="Close">×</button>
        </header>
        {state === 'sent' ? (
          <div className="jr-form-done" role="status">
            <h2>Thank you, {f.name.trim().split(' ')[0]}.</h2>
            <p>We have your details and will call you on +91 {digits} about {mine === 'Business Suite' ? 'the Business Suite' : `your ${mine} business`}.</p>
            <button type="button" className="jr-btn" onClick={onClose}>Back to the page</button>
          </div>
        ) : (
          <form onSubmit={send}>
            <h2 id="jr-form-title">{title}</h2>
            {about?.price && <p className="jr-form-about">{about.mode}: {about.price}. GST extra.</p>}
            {!about?.price && chips('What is your business?', [...TRADES, 'Another trade'], trade, setTrade)}
            {trade === 'Another trade' && <label>Which trade?<input value={f.other} onChange={set('other')} maxLength={80} /></label>}
            {chips('How many shops or branches?', SHOPS, shops, setShops)}
            <div className="jr-form-two">
              <label>Your name<input value={f.name} onChange={set('name')} autoComplete="name" required maxLength={80} /></label>
              <label>Mobile number<input value={f.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" required maxLength={20} /></label>
              <label>Business name<input value={f.business} onChange={set('business')} autoComplete="organization" maxLength={120} /></label>
              <label>Town or city<input value={f.city} onChange={set('city')} autoComplete="address-level2" maxLength={80} /></label>
            </div>
            <label>What should the app do for you?<textarea value={f.note} onChange={set('note')} rows={3} maxLength={1000} /></label>
            {/* Left empty by people; bots fill it, and Forms drops those. */}
            <input className="jr-trap" type="text" name="_honey" value={f._honey} onChange={set('_honey')} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <footer>
              <button type="submit" className="jr-btn" disabled={!!missing || state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send'}</button>
              {state === 'failed' ? <p role="alert">{why || 'That did not go through. Please try again.'} Or call {PHONE}.</p> : missing && <p>Please add {missing}.</p>}
            </footer>
          </form>
        )}
      </div>
    </dialog>
  );
}
