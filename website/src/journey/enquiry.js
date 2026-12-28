// The one door every form on this site sends to: the "Website enquiries" form in Magizhchi Forms, which belongs to the
// Magizhchi Software vertical; Forms makes each answer a CRM lead. The field names are shared with the other Magizhchi
// websites: change them only together.
const FORMS_IN = 'https://form.magizhchi.software/in/vtg2y97rzc';
export const PHONE = '+91 79049 96609';
export const tenDigits = (phone) => phone.replace(/\D/g, '').slice(-10);

/** Sends one enquiry. Answers { ok } and, when Forms said why not, { why }. */
export async function sendEnquiry(fields) {
  try {
    const res = await fetch(FORMS_IN, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ site: 'magizhchi.software', name: '', business: '', city: '', phone: '', email: '', wants: '', mode: '', plan: '', branches: '', cycle: '', price_shown: '', note: '', sent_by: '', _honey: '', ...fields }) });
    const out = await res.json().catch(() => ({}));
    return res.ok && out.ok === true ? { ok: true } : { ok: false, why: res.status === 429 && out.error ? out.error : '' };
  } catch { return { ok: false, why: '' }; }
}
