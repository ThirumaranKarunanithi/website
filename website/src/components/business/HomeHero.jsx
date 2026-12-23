import { motion } from 'framer-motion';
import AppIcon from './AppIcon';
import { BUSINESS_APPS, SUITE_TIERS } from './catalog';
import './business.css';
import Backdrop from '../fx/Backdrop';
import { STORY } from '../fx/story';
import sunrise from '../../assets/story/krishna-dawn.webp';
import companyLogo from '../../assets/logo-software-orange.webp';

// The opening screen: what we sell, all of it, as icons. Business apps on one side, the Suite in its three tiers on
// the other. Every icon flies to its app's details.

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.2, 0.7, 0.2, 1] },
});

export default function HomeHero() {
  return (
    <section id="hero" className="home-hero" data-bd aria-labelledby="home-title">
      <Backdrop {...STORY.hero} />
      <div className="biz-wrap home-inner">
        <div className="home-top">
          <motion.div className="home-brand" {...rise(0)}>
            <span className="home-brand-hop"><img src={companyLogo} alt="Magizhchi Software logo" width="96" height="96" /></span>
            <span className="home-brand-floor" aria-hidden="true" />
            <p className="home-brand-name">Magizhchi Software <span>(OPC) Pvt Ltd.</span></p>
          </motion.div>
          <motion.h1 className="home-h1" id="home-title" {...rise(0)}>
            Software for your trade.<br /><span>One suite to run it all.</span>
          </motion.h1>
          <motion.p className="home-sub" {...rise(1)}>
            Pick the app made for your business, then add only the Suite apps you need. One sign-in for everything,
            in Tamil and English, offline or online. Tap any app to see it.
          </motion.p>
          <motion.div className="home-actions" {...rise(2)}>
            <a className="biz-btn" href="#business-apps">See business apps</a>
            <a className="biz-btn biz-btn-soft" href="/prices/">See prices</a>
          </motion.div>
          {/* phones are too narrow for the scene behind the words, so they get the whole picture on its own */}
          <img className="home-sunrise" src={sunrise} alt="A shop owner opens his shutter at sunrise in front of a Krishna temple" width="1920" height="1280" />
        </div>

        <div className="home-cat">
          <motion.div className="cat-panel cat-biz" {...rise(3)}>
            <div className="cat-head">
              <h2 className="cat-title">Business apps</h2>
              <p className="cat-note">One app for each trade</p>
            </div>
            <div className="cat-grid">
              {BUSINESS_APPS.map((a) => <AppIcon key={a.id} app={a} />)}
            </div>
          </motion.div>

          <motion.div className="cat-panel cat-suite" {...rise(4)}>
            <div className="cat-head">
              <h2 className="cat-title">Magizhchi Business Suite</h2>
              <p className="cat-note">Add to any business app</p>
            </div>
            {SUITE_TIERS.map((t) => (
              <div className={`cat-tier tier-${t.key}`} key={t.key} style={{ '--tint': t.tint }}>
                <p className="cat-tier-name">{t.title}<span>{t.note}</span></p>
                <div className="cat-row">
                  {t.apps.map((a) => <AppIcon key={a.id} app={a} size={t.key === 'tools' ? 'sm' : 'md'} showTag={t.key !== 'tools'} />)}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
