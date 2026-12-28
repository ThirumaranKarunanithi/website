import { useEffect, useRef, useState } from 'react';
import { PHONE, sendEnquiry, tenDigits } from '../journey/enquiry';
import { S } from './words';

/**
 * The Buy window of an app's own page: 14 days free, then Magizhchi ID, or a name and number while the app is not open to everybody.
 * join: ID's join address, or null while closed. text, thanks: [Tamil, English]. count: { ask, options: [[shown, sent]] }.
 * title: other words for the window's heading; formOnly: ask for the name and number at once, for a plan that is not open yet.
 * extra: more fields for the enquiry (plan, cycle, price). children: what stands above the first button, such as the plan.
 */
export default function Buy({ app, look, join, text, thanks, count, extra, from, open, onClose, t, children, title = S.boxTitle, formOnly }) {
  const box = useRef(null);
  const [step, setStep] = useState(formOnly ? 'form' : 'free'); // free | form | sent
  const [f, setF] = useState({ name: '', phone: '', business: '', city: '', _honey: '' });
  const [many, setMany] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | failed
  const [why, setWhy] = useState('');
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  useEffect(() => { const d = box.current; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);

  const digits = tenDigits(f.phone);
  const missing = f.name.trim().length < 2 ? t(S.needName) : digits.length !== 10 ? t(S.needPhone) : '';
  const send = async (e) => {
    e.preventDefault();
    if (missing || state === 'sending') return;
    setState('sending');
    const out = await sendEnquiry({ name: f.name.trim(), business: f.business.trim(), city: f.city.trim(), phone: `+91 ${digits}`, wants: app,
      ...extra, ...(many && { [count.field]: many }), sent_by: from, _honey: f._honey });
    setWhy(out.why || ''); setState(out.ok ? 'idle' : 'failed'); if (out.ok) setStep('sent');
  };

  return (
    <dialog ref={box} className={`jr-form ${look}`} aria-labelledby="buy-title" onClose={onClose} onClick={(e) => { if (e.target === box.current) onClose(); }}>
      <div>
        <header><p>{app}</p><button type="button" className="jr-form-x" onClick={onClose} aria-label={t(S.close)}>×</button></header>
        {step === 'free' && (
          <div className="jr-form-done">
            <h2 id="buy-title">{t(title)}</h2>
            {children}
            <p>{t(text)}</p>
            <p>{t(join ? S.boxNextId : S.boxNextCall)}</p>
            {join ? <a className="jr-btn" href={join}>{t(S.ok)}</a> : <button type="button" className="jr-btn" onClick={() => setStep('form')}>{t(S.ok)}</button>}
          </div>
        )}
        {step === 'form' && (
          <form onSubmit={send}>
            <h2 id="buy-title">{t(title)}</h2>
            <div className="jr-form-two">
              <label>{t(S.name)}<input value={f.name} onChange={set('name')} autoComplete="name" required maxLength={80} /></label>
              <label>{t(S.phone)}<input value={f.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" required maxLength={20} /></label>
              <label>{t(S.business)}<input value={f.business} onChange={set('business')} autoComplete="organization" maxLength={120} /></label>
              <label>{t(S.city)}<input value={f.city} onChange={set('city')} autoComplete="address-level2" maxLength={80} /></label>
            </div>
            <fieldset>
              <legend>{t(count.ask)}</legend>
              {count.options.map(([shown, sent]) => <button key={sent} type="button" aria-pressed={many === sent} onClick={() => setMany(sent)}>{shown}</button>)}
            </fieldset>
            <input className="jr-trap" type="text" name="_honey" value={f._honey} onChange={set('_honey')} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <footer>
              <button type="submit" className="jr-btn" disabled={!!missing || state === 'sending'}>{t(state === 'sending' ? S.sending : S.send)}</button>
              {state === 'failed' ? <p role="alert">{why ? `${why} ` : ''}{t(S.failed)} {PHONE}</p> : missing && <p>{missing}</p>}
            </footer>
          </form>
        )}
        {step === 'sent' && (
          <div className="jr-form-done" role="status">
            <h2 id="buy-title">{t(S.thanks)}, {f.name.trim().split(' ')[0]}</h2>
            <p>{t(thanks)} +91 {digits}</p>
            <button type="button" className="jr-btn" onClick={onClose}>{t(S.close)}</button>
          </div>
        )}
      </div>
    </dialog>
  );
}
