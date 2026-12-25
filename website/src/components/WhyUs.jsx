import { motion } from 'framer-motion';
import Backdrop from './fx/Backdrop';
import { STORY } from './fx/story';

// Why Magizhchi: eight reasons that are true of our apps and of no one else's, then the promise.
const REASONS = [
  { title: 'Made for your trade', text: 'Pawnbroking and Daily Finance are built around the counter: interest, renewals, part payments, auctions, collection rounds and the day close. Car Parking is built around the bay, the gate and the monthly bill, and Marketing Agency around each client.' },
  { title: 'Tamil and English', text: 'Every screen, bill, receipt and letter in either language, so your staff work the way they speak.' },
  { title: 'Offline or online', text: 'Run on one computer with no internet, or online with phone apps for you and your collectors.' },
  { title: 'One sign-in for everything', text: 'One Magizhchi ID opens every app, for you and for each person on your team.' },
  { title: 'Your assistant on top', text: 'Tell Magizhchi PA what you want, by voice or text, and see the whole business in one place.' },
  { title: 'Set up with you, in Madurai', text: 'We set up your branches, bring in your data and show your staff, and you can call or visit us.' },
  { title: 'Pay for what you use', text: 'Start with the app for your trade and add Suite apps only when you need them. Prices are on this page.' },
  { title: 'Your data, your control', text: 'Each business sees only its own records, and you decide who can open which app.' },
];

const rise = (i = 0) => ({
  initial: { y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0 },
  transition: { duration: 0.55, delay: i * 0.06, ease: 'easeOut' },
});

export default function WhyUs() {
  return (
    <section id="why" data-bd className="why-section">
      <Backdrop {...STORY.growth} />
      <div className="biz-wrap" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div className="why-intro" {...rise(0)}>
          <h2 className="biz-h2">Why businesses choose Magizhchi</h2>
          <p className="biz-lead">Software made in Madurai for the way shops, lenders and offices here really work.</p>
        </motion.div>

        <div className="why-panel">
          <ul className="why-list">
            {REASONS.map((r, i) => (
              <motion.li key={r.title} className="why-item" {...rise(i % 2)}>
                <h3 className="why-title">{r.title}</h3>
                <p className="why-text">{r.text}</p>
              </motion.li>
            ))}
          </ul>
          <motion.blockquote className="why-promise" {...rise(1)}>
            <p>Simple to use, strong in the work it does, and there when your shop opens every morning.</p>
            <footer>Our promise to every business that uses Magizhchi</footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
