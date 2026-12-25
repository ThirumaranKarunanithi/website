import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { CHAPTERS, startStory } from './engine';
import { TRADES, FRONTS, TOOLS, BILLS, WISHES, CLOCK } from './data';
import TradeForm from './TradeForm';
import { PriceDoors, Reach } from './HomeEnd';
import street from '../assets/story/open-street.webp';
import shop from '../assets/story/open-shop.webp';
import man from '../assets/story/open-man.webp';
import shutter from '../assets/story/open-roll.webp';
import { roomPa, roomEnd } from './room';
import logo from '../assets/logo-software-orange.webp';
import logoPa from '../assets/logo-magizhchi-pa.webp';
import lamp from '../assets/pa-hero.webp';
import './journey.css';

// The home page as one working day: the shutter goes up, any trade can stand at the counter, its paper travels to the
// customer and into the Business Suite, and Magizhchi PA, the lamp, looks after it all.

const LINKS = { Pawnbroking: '/website/#app-pawn', 'Daily Finance': '/website/#app-finance', 'Car Parking': '/website/#app-parking', 'Marketing Agency': '/website/#app-agency' };

// No shutter for people who switch animations off, when the page is reopened lower down, or when they come back here from
// the prices page or the full website.
const skipShutter = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.scrollY > 80
  || !!window.location.hash || (performance.getEntriesByType('navigation')[0]?.type !== 'reload' && document.referrer.startsWith(`${window.location.origin}/`));

function Opening() {
  return (
    <div className="jr-layer jr-dawn" role="img" aria-label="A shop owner pushes his shutter up at sunrise; behind him stands a Krishna temple with Lord Krishna playing the flute">
      <div className="jr-cam">
        <div className="jr-door">
          <img className="jr-streetpic" src={street} alt="" fetchPriority="high" data-open />
          <i className="jr-shade" />
          <i className="jr-bloom" />
          <img className="jr-manpic" src={man} alt="" data-open /><canvas className="jr-man" width="444" height="1118" />
          <div className="jr-roll"><img className="jr-slats" src={shutter} alt="" data-open /><p><img src={logo} alt="" />Magizhchi Software</p><b /></div>
        </div>
        <img className="jr-shoppic" src={shop} alt="" data-open />
        <i className="jr-dim" /><i className="jr-spill" />
      </div>
      <i className="jr-heroshade" />
    </div>
  );
}

function Lang({ lang, onPick }) {
  return (
    <div className="jr-pick jr-lang" role="group" aria-label="Language">
      <button type="button" lang="ta" aria-pressed={lang === 'ta'} onClick={() => onPick('ta')}>தமிழ்</button>
      <button type="button" aria-pressed={lang === 'en'} onClick={() => onPick('en')}>English</button>
    </div>
  );
}

export default function Journey() {
  const root = useRef(null);
  const [skip] = useState(skipShutter);
  const [open, setOpen] = useState(skip);
  const [lang, setLang] = useState('en');
  const [trade, setTrade] = useState('finance');
  const [wish, setWish] = useState(0);
  const [asking, setAsking] = useState(false);
  const story = useRef(null);
  const picked = useRef(false); // once the visitor picks a trade, scrolling stops changing it

  const onTrade = useCallback((k) => { if (!picked.current) setTrade(k); }, []);

  // The opening plays once, only after its photographs have loaded.
  useLayoutEffect(() => {
    const s = startStory(root.current, onTrade, skip);
    story.current = s;
    if (window.location.hash === '#contact') {
      // again once the typeface is in: it changes the height of everything above
      const down = () => document.getElementById('contact').scrollIntoView({ behavior: 'instant' });
      down(); document.fonts?.ready.then(() => requestAnimationFrame(down));
    }
    let live = true;
    if (!skip) {
      const pics = [...root.current.querySelectorAll('[data-open]')].map((n) => n.decode().catch(() => {}));
      Promise.race([Promise.all(pics), new Promise((r) => { setTimeout(r, 4000); })]).then(() => { if (live) s.play(() => setOpen(true)); });
    }
    return () => { live = false; s.stop(); };
  }, [onTrade, skip]);

  const to = (chapter) => (e) => { e.preventDefault(); story.current.go(CHAPTERS[chapter]); };
  const bill = BILLS[trade], b = bill[lang], w = WISHES[wish];
  const krishna = lang === 'ta' ? 'கிருஷ்ணா' : 'Krishna';

  return (
    <>
      <main ref={root} className={`jr${open ? ' is-open' : ''}${skip ? ' no-shutter' : ''}`} data-trade={trade}>
        {/* phones: each screen of the trades stops the swipe, so one swipe shows one app */}
        {Array.from({ length: TRADES.length + 2 }, (_, i) => <i key={i} className="jr-snap" style={{ top: `${i * 100}svh`, height: i === TRADES.length + 1 ? 'auto' : '100svh', bottom: i === TRADES.length + 1 ? 0 : 'auto' }} aria-hidden="true" />)}
        <div className="jr-stage">
          <Opening />
          <div className="jr-hero">
            <h1>One suite to run your whole business.</h1>
            <p>An app for your trade, an app for every department, and Magizhchi PA to look after it all. In Tamil and English.</p>
            <div className="jr-actions">
              <a className="jr-btn" href="/website/#suite" onClick={to('suite')}>See the Business Suite</a>
              <a className="jr-btn jr-btn-soft" href="/website/#product-pa" onClick={to('pa')}>Meet Magizhchi PA</a>
            </div>
          </div>

          <div className="jr-layer jr-inside" />
          <div className="jr-layer jr-trades">
            {TRADES.map((t) => <img key={t.name} src={t.photo} alt="" style={{ objectPosition: t.focus }} fetchPriority="low" data-photo />)}
          </div>
          <section className="jr-cap jr-cap-trades" data-cap="trades">
            <h2>An app for every business.</h2>
            <div className="jr-wheel">
              <ul>
                {TRADES.map((t) => (
                  <li key={t.name} data-name>
                    {t.live ? <a href={LINKS[t.name]} className={t.name.length > 14 ? 'is-long' : undefined}>{t.name}</a> : t.name}
                    <em className={t.live ? 'is-live' : ''}>{t.live ? 'Live' : 'Coming next'}</em>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="jr-layer jr-paperfield" />
          <div className="jr-billslot" />
          <section className="jr-cap jr-cap-bill" data-cap="bill">
            <h2>Each trade, its own way of working.</h2>
            <p>A finance line, a parking bay and a gold loan are not the same job. So each gets its own app.</p>
            <div className="jr-pick" role="group" aria-label="Trade">
              {Object.entries(BILLS).map(([k, v]) => (
                <button key={k} type="button" aria-pressed={trade === k} onClick={() => { picked.current = true; setTrade(k); }}>{v.tab[0]}</button>
              ))}
            </div>
            <Lang lang={lang} onPick={setLang} />
          </section>

          <div className="jr-layer jr-msgfield"><p className="jr-bignumber" aria-hidden="true">{bill.id}</p></div>
          <div className="jr-phone">
            <div className="jr-screen">
              <p className="jr-chat-head"><i>M</i>{bill.shop}</p>
              <div className="jr-stop" data-stop="msg" />
              <p className="jr-bubble" lang={lang}>{b.msg}</p>
            </div>
          </div>
          <section className="jr-cap jr-cap-next" data-cap="next">
            <h2>Your customer hears from you on WhatsApp.</h2>
            <p>Bills, receipts and reminders, each with your own business name in it.</p>
          </section>

          <div className="jr-layer jr-street" />
          <section className="jr-cap jr-cap-suite" data-cap="suite">
            <h2>Magizhchi Business Suite</h2>
            <p>One app for each department, and one sign-in for all of them. Start with one and add the next when you are ready.</p>
          </section>
          <div className="jr-fronts">
            <div className="jr-row">
              {FRONTS.map((f) => (
                <article key={f.name} className="jr-front" style={{ '--c': f.color }}>
                  <h3><img src={f.logo} alt="" width="44" height="44" />{f.name}</h3>
                  <div className="jr-window">
                    <img src={f.photo} alt="" style={{ objectPosition: f.focus }} />
                    {f.stop && <div className="jr-stop" data-stop="manager" />}
                    <div className="jr-minishutter" data-mini aria-hidden="true"><b /></div>
                  </div>
                  <p>{f.line}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="jr-tools">
            <p>Eight tools they all share</p>
            <ul>{TOOLS.map(([n, src]) => <li key={n}><img src={src} alt="" width="40" height="40" /><span>{n}</span></li>)}</ul>
          </div>

          <div className="jr-layer jr-night"><picture><source media="(max-width: 760px)" srcSet={roomPa.phone} /><img src={roomPa.wide} srcSet={roomPa.wideSet} sizes="100vw" alt="" className="jr-room" fetchPriority="low" /></picture><div className="jr-glow" /></div>
          <div className="jr-lamp"><img src={lamp} alt="The Magizhchi PA lamp, with a smiling genie rising from it" width="900" height="900" /></div>
          <section className="jr-pa" data-cap="pa">
            <h2>Magizhchi PA<span>Your wish, done.</span></h2>
            <p className="jr-pa-lead">Say it, type it or show it a photo. PA knows every business and branch you run, and works across your Magizhchi apps.</p>
            <div className="jr-wishes" role="group" aria-label="Try a wish">
              {WISHES.map((x, i) => <button key={x.app} type="button" lang={lang} aria-pressed={wish === i} onClick={() => setWish(i)}>{x[lang][0]}</button>)}
            </div>
            <div className="jr-reply" key={`${wish}${lang}`} aria-live="polite">
              <img src={logoPa} alt="" width="48" height="48" />
              <p lang={lang}>{w[lang][1]}<small>{lang === 'ta' ? `மாதிரி பதில், ${w.app}` : `Sample answer from ${w.app}`}</small></p>
            </div>
            <Lang lang={lang} onPick={setLang} />
          </section>

          <article className="jr-bill" lang={lang} aria-label="Sample bill">
            <header data-line><strong>{bill.shop}</strong><span>Sample</span></header>
            <p className="jr-two" data-line><span>{b.no} <b>{bill.id}</b></span><span><b>{b.date}</b></span></p>
            {b.rows.map(([k, v], i) => <p className="jr-line" data-line key={i}><span>{k}</span><b>{v}</b></p>)}
            <div className="jr-loan" data-line><span>{b.big[0]}</span><b>{bill.amount}</b><small>{b.big[1]}</small></div>
            <p className="jr-line" data-line><span>{b.last[0]}</span><b>{b.last[1]}</b></p>
          </article>
          <div className="jr-slip" aria-hidden="true"><b>{bill.id}</b><span>{krishna}</span><b>{bill.amount}</b></div>

          <p className="jr-clock" data-now="0" aria-hidden="true">
            <img src={logoPa} alt="" width="30" height="30" />
            {CLOCK.map(([time, what]) => <span key={time}><b>{time}</b> {what}</span>)}
          </p>
        </div>
      </main>

      <PriceDoors />

      <section className="jr-end">
        <picture><source media="(max-width: 760px)" srcSet={roomEnd.phone} /><img src={roomEnd.wide} srcSet={roomEnd.wideSet} sizes="100vw" alt="An orange office with a small model of a growing business: towers, a laptop and coins on an ivory desk" loading="lazy" /></picture>
        <div>
          <h2>Start with one shop. Grow without changing software.</h2>
          <p>Add a branch, a department or a whole new business to the same suite. Your trade is not in the list yet? Tell us about it.</p>
          <div className="jr-actions">
            <button type="button" className="jr-btn" onClick={() => setAsking(true)}>Tell us your trade</button>
            <a className="jr-btn jr-btn-soft" href="/prices/">See prices</a>
            <a className="jr-btn jr-btn-soft" href="/website/">View full website</a>
          </div>
        </div>
      </section>

      <Reach onAsk={() => setAsking(true)} />

      <TradeForm open={asking} onClose={() => setAsking(false)} />

      <nav className="jr-nav" aria-label="Main">
        <a href="/" className="jr-brand"><img src={logo} alt="" width="46" height="46" />Magizhchi Software</a>
        <a href="/website/#business-apps" onClick={to('apps')}>Business apps</a><a href="/website/#suite" onClick={to('suite')}>Business Suite</a><a href="/website/#product-pa" onClick={to('pa')}>Magizhchi PA</a><a href="/prices/">Prices</a><a href="#contact">Contact</a>
      </nav>
    </>
  );
}
