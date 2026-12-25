import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Backdrop from './fx/Backdrop';
import { STORY } from './fx/story';

// Enquiry: the visitor says who they are and what they need, and presses Send. The answers go to the
// "Website enquiries" form in Magizhchi Forms (its website address, FORMS_IN); Forms turns each one into a
// lead in Magizhchi CRM. Nothing is sent on WhatsApp or email from this form.
const FORMS_IN = 'https://form.magizhchi.software/in/vtg2y97rzc';
const PHONE = '+91 79049 96609';
const PHONE_LINK = '+917904996609';
const WHATSAPP = '917904996609';
const EMAIL = 'thirumarankarunanithi@magizhchi.software';
const ADDRESS = ['Pooja building, Plot No 17', 'Vaithiyanatha Iyer Street', 'Shenoy Nagar, Madurai'];
const MAP = 'https://www.google.com/maps/search/?api=1&query=Vaithiyanatha+Iyer+Street+Shenoy+Nagar+Madurai';
const NEEDS = ['Pawnbroking', 'Daily Finance', 'Car Parking', 'Marketing Agency', 'Business Suite', 'A demo', 'Something else'];

const rise = (i = 0) => ({
  initial: { y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0 },
  transition: { duration: 0.6, delay: i * 0.08, ease: 'easeOut' },
});

export default function ContactUs() {
  const [f, setF] = useState({ name: '', business: '', city: '', phone: '', note: '', _honey: '' });
  const [needs, setNeeds] = useState(['A demo']);
  // "Talk to us" on an app's card brings that app along
  useEffect(() => {
    const want = (e) => setNeeds((s) => [...s.filter((n) => n !== 'A demo' && n !== e.detail), e.detail]);
    window.addEventListener('mz-want', want);
    return () => window.removeEventListener('mz-want', want);
  }, []);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (n) => setNeeds((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));

  const digits = f.phone.replace(/\D/g, '').slice(-10);
  const ready = f.name.trim().length > 1 && digits.length === 10 && FORMS_IN !== '';
  const [state, setState] = useState('idle'); // idle | sending | sent | failed
  const [why, setWhy] = useState(''); // Forms' own words when one visitor sends too often (429)

  const send = async (e) => {
    e.preventDefault();
    if (!ready || state === 'sending') return;
    setState('sending');
    const body = { site: 'magizhchi.software', name: f.name.trim(), business: f.business.trim(), city: f.city.trim(),
      phone: '+91 ' + digits, email: '', wants: needs.join(', '), mode: '', plan: '', branches: '', cycle: '',
      price_shown: '', note: f.note.trim(), sent_by: 'Website form', _honey: f._honey };
    try {
      const res = await fetch(FORMS_IN, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok === true) setState('sent'); else { setWhy(res.status === 429 && out.error ? out.error : ''); setState('failed'); }
    } catch { setWhy(''); setState('failed'); }
  };

  return (
    <section id="contact" data-bd className="enq-section">
      <Backdrop {...STORY.contact} />
      <div className="biz-wrap" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div className="enq-intro" {...rise(0)}>
          <h2 className="biz-h2">Tell us about your business</h2>
          <p className="biz-lead">Fill in a few details and press Send. We will call you back the same working day to show the app on your own work.</p>
        </motion.div>

        <div className="enq-grid">
          <motion.form className="enq-form" {...rise(1)} onSubmit={send}>
            <div className="enq-fields">
              <label className="enq-field">
                <span>Your name</span>
                <input value={f.name} onChange={set('name')} autoComplete="name" required placeholder="Full name" />
              </label>
              <label className="enq-field">
                <span>Business name</span>
                <input value={f.business} onChange={set('business')} autoComplete="organization" placeholder="Shop or company name" />
              </label>
              <label className="enq-field">
                <span>Town or city</span>
                <input value={f.city} onChange={set('city')} autoComplete="address-level2" placeholder="Madurai" />
              </label>
              <label className="enq-field">
                <span>Phone number</span>
                <input value={f.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" required placeholder="10-digit mobile" />
              </label>
            </div>

            <fieldset className="enq-needs">
              <legend>What would you like?</legend>
              {NEEDS.map((n) => (
                <button type="button" key={n} className={`enq-chip${needs.includes(n) ? ' is-on' : ''}`} aria-pressed={needs.includes(n)} onClick={() => toggle(n)}>
                  {n}
                </button>
              ))}
            </fieldset>

            <label className="enq-field">
              <span>Anything else we should know</span>
              <textarea value={f.note} onChange={set('note')} rows={3} placeholder="Two branches, about 300 loans a month" />
            </label>

            {/* Left empty by people; bots fill it, and Forms drops those. */}
            <input type="text" name="_honey" value={f._honey} onChange={set('_honey')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />

            {state === 'sent' ? (
              <div className="enq-preview" role="status">
                <p className="enq-preview-title">Thank you, {f.name.trim().split(' ')[0]}</p>
                <p className="enq-bubble">We have your details and will call you on +91 {digits} the same working day.</p>
              </div>
            ) : (
              <div className="enq-actions">
                <button type="submit" className="enq-btn enq-btn-wa" disabled={!ready || state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send'}</button>
                {state === 'failed' && <span className="enq-hint" role="alert">{why ? <>{why} Or call {PHONE}.</> : <>That didn't go through. Please try again, or call {PHONE}.</>}</span>}
                {state !== 'failed' && !ready && <span className="enq-hint">Add your name and a 10-digit mobile number to send.</span>}
              </div>
            )}
          </motion.form>

          <motion.aside className="enq-reach" {...rise(2)} aria-label="Other ways to reach us">
            <h3 className="enq-reach-title">Or reach us directly</h3>
            <a className="enq-row" href={`tel:${PHONE_LINK}`}>
              <span className="enq-row-label">Call</span>
              <span className="enq-row-value">{PHONE}</span>
            </a>
            <a className="enq-row" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
              <span className="enq-row-label">WhatsApp</span>
              <span className="enq-row-value">{PHONE}</span>
            </a>
            <a className="enq-row" href={`mailto:${EMAIL}`}>
              <span className="enq-row-label">Email</span>
              <span className="enq-row-value enq-break">{EMAIL}</span>
            </a>
            <a className="enq-row" href={MAP} target="_blank" rel="noopener noreferrer">
              <span className="enq-row-label">Visit us</span>
              <span className="enq-row-value">{ADDRESS.map((l) => <span key={l} style={{ display: 'block' }}>{l}</span>)}</span>
            </a>
            <p className="enq-company">Magizhchi Software (OPC) Pvt Ltd.</p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
