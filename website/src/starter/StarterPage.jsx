import { useEffect, useRef, useState } from 'react';
import { PHONE } from '../journey/enquiry';
import { room, upright } from '../journey/rooms';
import Buy from '../sell/Buy';
import { S } from '../sell/words';
import useLang from '../sell/useLang';
import { BRANCHES, DAYS, FAQ, FITS, OTHERS, STAGES, STEPS, TRADES, W, phonesWord } from './words';
import '../journey/journey.css';
import './starter.css';

// Magizhchi Starter's own website: one customer followed through the app, who it is for, the 14 free days and the plans.
// The trial button goes to Magizhchi ID's join page once Starter is open to everybody; until then it takes a name and number.
// Turn JOIN_OPEN on only when the owner has opened Starter to every business (STARTER_ONLY_ORGS off, STARTER_PLANS on).
const JOIN_OPEN = false;
const JOIN = JOIN_OPEN ? 'https://accounts.magizhchi.software/?join=starter' : null;
const APP = 'https://starter.magizhchi.software/';

const files = import.meta.glob('../assets/starter/*.webp', { eager: true, query: '?url', import: 'default' });
const pic = (name) => files[`../assets/starter/${name}.webp`];
const set = (name, widths) => widths.map((w) => `${pic(`${name}-${w}`)} ${w}w`).join(', ');
const rs = (n) => `₹${n.toLocaleString('en-IN')}`;
const LANG = ['ta', 'en'];
const DEPARTMENTS = ['marketing', 'crm', 'books', 'people', 'manager'];

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const go = (id) => (e) => { e.preventDefault(); document.getElementById(id).scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); };

const Pick = ({ label, options, value, pick }) => (
  <div className="st-pick" role="group" aria-label={label}>
    {options.map(([v, shown]) => <button key={String(v)} type="button" aria-pressed={v === value} onClick={() => pick(v)}>{shown}</button>)}
  </div>
);

/** The customer (the logo's orange ball) rolls down the thread as the page is scrolled; the phone shows the screen of that step. */
function Flow({ t, lang }) {
  const list = useRef(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    let wait = 0;
    const look = () => {
      wait = 0;
      const box = list.current.getBoundingClientRect(), eye = window.innerHeight * 0.5;
      const ball = Math.min(box.height, Math.max(0, eye - box.top));
      list.current.style.setProperty('--ball', `${ball}px`);
      let near = 0;
      [...list.current.children].forEach((li, i) => { if (li.getBoundingClientRect().top <= eye) near = i; });
      setAt(near);
    };
    const ask = () => { wait ||= requestAnimationFrame(look); };
    look();
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(wait); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, []);
  return (
    <div className="st-way">
      <ol ref={list}>
        {STEPS.map((s, i) => (
          <li key={s.room} data-on={i === at || undefined}>
            <picture>
              <source media="(max-width: 820px)" srcSet={set(`room-${s.room}-phone`, [780, 1560])} sizes="92vw" />
              <img src={pic(`room-${s.room}-wide-1920`)} srcSet={set(`room-${s.room}-wide`, [1920, 2880, 3840])} sizes="(min-width: 1240px) 1500px, 120vw" alt="" loading="lazy" />
            </picture>
            <h3>{t(s.t)}</h3>
            <p>{t(s.d)}</p>
            <div className="st-phone st-here"><img src={pic(`app-${s.room}-${LANG[lang]}`)} alt="" width="780" height="1688" loading="lazy" /></div>
          </li>
        ))}
      </ol>
      <div className="st-hold"><div className="st-phone">
        {STEPS.map((s, i) => <img key={s.room} src={pic(`app-${s.room}-${LANG[lang]}`)} alt={i === at ? t(s.t) : ''} aria-hidden={i !== at} data-on={i === at || undefined} width="780" height="1688" loading="lazy" />)}
      </div></div>
    </div>
  );
}

const otherPrice = (s, n) => s.other[n >= 21 ? 2 : n >= 6 ? 1 : 0];
const priceOf = (s, n, yearly) => (yearly ? s.year + (n - 1) * s.otherYear : s.month + (n - 1) * otherPrice(s, n));

function Plans({ t, places, setPlaces, yearly, setYearly, start }) {
  const many = places >= 6, year = yearly && !many;
  return (
    <>
      <div className="st-asks">
        <div className="st-count">
          <span id="st-many">{t(W.places)}</span>
          <button type="button" aria-label={t(W.less)} disabled={places === 1} onClick={() => setPlaces(places - 1)}>−</button>
          <output aria-labelledby="st-many" aria-live="polite">{places}</output>
          <button type="button" aria-label={t(W.more)} disabled={places === 50} onClick={() => setPlaces(places + 1)}>+</button>
        </div>
        {many ? <p>{t(W.monthOnly)}</p> : <Pick label={t(W.cycle)} options={[[false, t(W.monthly)], [true, t(W.yearly)]]} value={yearly} pick={setYearly} />}
      </div>
      <div className="st-plans">
        {STAGES.map((s) => (
          <section key={s.id} className={s.open ? 'is-open' : undefined}>
            <h3>{s.name}{!s.open && <em>{t(W.soon)}</em>}</h3>
            <p>{t(s.who)}</p>
            <strong>{rs(priceOf(s, places, year))} <small>{t(year ? W.aYear : W.aMonth)}</small></strong>
            <ul>
              {[...s.has, phonesWord(s.phones + (places - 1) * s.otherPhones)].map((x) => <li key={x[1]}>{t(x)}</li>)}
            </ul>
            <button type="button" className={`jr-btn${s.open ? '' : ' jr-btn-soft'}`} onClick={() => start(s.id)}>{t(s.open ? W.trial : W.tell)}</button>
          </section>
        ))}
      </div>
      <p className="st-soft">{t(W.gst)}</p>
    </>
  );
}

export default function StarterPage() {
  const [lang, setLang, t] = useLang();
  const [asked, setAsked] = useState(() => (new URLSearchParams(window.location.search).has('trial') ? 'g' : null)); // the plan whose window is open; ?trial opens it at once
  const [places, setPlaces] = useState(1);
  const [yearly, setYearly] = useState(false);
  const stage = STAGES.find((s) => s.id === (asked || 'g'));
  const year = yearly && places < 6;
  const price = (say) => `${rs(priceOf(stage, places, year))} ${say(year ? W.aYear : W.aMonth)}`;
  const trial = (more = '') => <button type="button" className={`jr-btn ${more}`} onClick={() => setAsked('g')}>{t(W.trial)}</button>;
  // a link such as /starter/#plans: the section does not exist yet when the browser looks for it
  useEffect(() => {
    const down = () => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    down(); document.fonts?.ready.then(() => requestAnimationFrame(down));
  }, []);
  useEffect(() => { document.title = lang ? 'Magizhchi Starter: every enquiry in one list, 14 days free' : 'Magizhchi Starter: எல்லா விசாரிப்பும் ஒரே லிஸ்ட்டுல, 14 நாள் இலவசம்'; }, [lang]);

  return (
    <div className="st">
      <header className="st-top">
        <a href="#top" className="st-brand" onClick={go('top')}><img src={pic('logo-256')} alt="" width="48" height="48" />Magizhchi Starter</a>
        <nav aria-label="Magizhchi Starter">
          {[['how', W.how], ['who', W.who], ['plans', W.plans], ['ask', W.ask]].map(([id, w]) => <a key={id} href={`#${id}`} onClick={go(id)}>{t(w)}</a>)}
          <a href={APP}>{t(W.signIn)}</a>
        </nav>
        <div className="st-pick st-lang" role="group" aria-label="Language">
          {['தமிழ்', 'English'].map((n, i) => <button key={n} type="button" lang={LANG[i]} aria-pressed={lang === i} onClick={() => setLang(i)}>{n}</button>)}
        </div>
        {trial('st-topbtn')}
      </header>

      <main>
        <section className="st-hero" id="top">
          <picture>
            <source media="(max-width: 820px)" srcSet={set('room-welcome-phone', [780, 1560])} sizes="100vw" />
            <img src={pic('room-welcome-wide-1920')} srcSet={set('room-welcome-wide', [1280, 1920, 2880, 3840])} sizes="max(100vw, 160vh)" alt="" fetchPriority="high" />
          </picture>
          <div>
            <h1>{t(W.title)}</h1>
            <p>{t(W.lead)}</p>
            <div className="st-two">{trial()}<a className="jr-btn jr-btn-soft" href="#how" onClick={go('how')}>{t(W.how)}</a></div>
            <p className="st-free">{t(W.free)}</p>
          </div>
        </section>

        <section className="st-flow" id="how">
          <h2>{t(W.flow)}</h2>
          <p className="st-lead">{t(W.flowSub)}</p>
          <Flow t={t} lang={lang} />
          <p className="st-soft">{t(W.sample)}</p>
        </section>

        <section className="st-all">
          <div><h2>{t(W.all)}</h2><p>{t(W.allText)}</p></div>
          <img src={pic(`app-all-${LANG[lang]}-1366`)} srcSet={set(`app-all-${LANG[lang]}`, [1366, 2732])} sizes="(max-width: 1100px) 150vw, 1100px" alt={t(W.all)} width="1366" height="854" loading="lazy" />
        </section>

        <section className="st-who" id="who">
          <h2>{t(W.whoTitle)}</h2>
          <p className="st-lead">{t(W.whoSub)}</p>
          <ul className="st-trades">
            {TRADES.map(([id, name, call]) => (
              <li key={id}><img src={room(id).tall} srcSet={room(id).tallSet} sizes="(max-width: 820px) 78vw, 400px" alt="" loading="lazy" /><h3>{t(name)}</h3><p>{t(call)}</p></li>
            ))}
          </ul>
          <div className="st-suits">
            <div><h3>{t(W.fits)}</h3><ul>{FITS.map((f) => <li key={f[1]}>{t(f)}</li>)}</ul></div>
            <div><h3>{t(W.other)}</h3><dl>{OTHERS.map(([when, app, href]) => <div key={app}><dt>{t(when)}</dt><dd><a href={href}>{app}</a></dd></div>)}</dl></div>
          </div>
        </section>

        <section className="st-days">
          <h2>{t(W.days)}</h2>
          <ol>{DAYS.map(([when, what]) => <li key={when[1]}><h3>{t(when)}</h3><p>{t(what)}</p></li>)}</ol>
          {trial('jr-btn-soft')}
        </section>

        <section className="st-prices" id="plans">
          <h2>{t(W.plansTitle)}</h2>
          <p className="st-lead">{t(W.plansSub)}</p>
          <Plans {...{ t, places, setPlaces, yearly, setYearly }} start={setAsked} />
        </section>

        <section className="st-suite">
          <div>
            <h2>{t(W.suite)}</h2>
            <p>{t(W.suiteText)}</p>
            <a className="jr-btn jr-btn-soft" href="/website/#suite">{t(W.seeSuite)}</a>
          </div>
          <div className="st-join" aria-hidden="true">
            <img src={pic('logo-640')} alt="" width="640" height="640" loading="lazy" />
            <ul>{DEPARTMENTS.map((d) => <li key={d}><img src={upright(d).src} srcSet={upright(d).srcSet} sizes="150px" alt="" loading="lazy" /></li>)}</ul>
          </div>
        </section>

        <section className="st-ask" id="ask">
          <h2>{t(W.faq)}</h2>
          <div>{FAQ.map(([q, a]) => <details key={q[1]}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</div>
        </section>

        <section className="st-end">
          <div><h2>{t(W.endTitle)}</h2>{trial('jr-btn-soft')}<p className="st-free">{t(W.free)}</p></div>
          <img src={pic('logo-640')} alt="" width="640" height="640" loading="lazy" />
        </section>
      </main>

      <footer className="st-foot">
        <p>{t(S.ask)} <a href="https://wa.me/917904996609">{PHONE}</a></p>
        <p>{t(W.phoneNote)}</p>
        <nav aria-label="Magizhchi Software"><a href="/">Magizhchi Software</a><a href="/website/#suite">Business Suite</a><a href="/prices/">{t(W.plans)}</a><a href="/privacy/">Privacy policy</a></nav>
      </footer>

      <Buy key={asked || 'shut'} open={!!asked} onClose={() => setAsked(null)} t={t} app="Magizhchi Starter" look="st-buy" from="Starter page"
        join={stage.open && JOIN ? `${JOIN}&plan=${stage.id}&every=${year ? 'year' : 'month'}` : null}
        title={stage.open ? undefined : [`${stage.name} வந்ததும் சொல்றோம்`, `We will tell you when ${stage.name} opens`]} formOnly={!stage.open}
        text={W.boxText} thanks={stage.open ? W.thanksText : [`${stage.name} வந்ததும் இந்த நம்பருக்குச் சொல்றோம்:`, `When ${stage.name} opens we will tell you on:`]}
        count={{ ask: W.branches, options: BRANCHES, field: 'branches' }}
        extra={{ plan: stage.open ? `${stage.name}, 14 days free` : `${stage.name}, tell me when it opens`, cycle: year ? 'Yearly' : 'Monthly', price_shown: `${price((w) => w[1])} + GST, ${places} ${places === 1 ? 'branch' : 'branches'}` }}>
        <p>{t(W.after)}: <b>{price(t)}</b> + 18% GST</p>
      </Buy>
    </div>
  );
}
