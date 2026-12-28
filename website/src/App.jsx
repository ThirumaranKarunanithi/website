import { useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import HomeHero from './components/business/HomeHero';
import Vision from './components/Vision';
import CurrentSolution from './components/CurrentSolution';
import WhyUs from './components/WhyUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import BusinessApps from './components/business/BusinessApps';
import StarterBand from './starter/StarterBand';
import SuiteConnect from './components/business/SuiteConnect';
import Pricing from './components/business/Pricing';
import Effects from './components/fx/Effects';

// Order: what we sell first (business apps for each trade), then the Suite that connects them, each Suite app in
// detail, the prices, and why us. The old "Upcoming products" block is retired: its apps are live or listed
// under Business apps now.
// A link such as /website/#app-pawn: the section does not exist yet when the browser looks for it, so go there once the
// page is drawn, and again when the typeface and pictures have settled, unless the visitor has already moved.
function useHash() {
  useEffect(() => {
    const node = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1));
    if (!node) return undefined;
    let mine = true;
    const go = () => { if (mine) node.scrollIntoView({ behavior: 'instant' }); };
    const stop = () => { mine = false; };
    const moves = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    moves.forEach((m) => window.addEventListener(m, stop, { passive: true }));
    go();
    document.fonts?.ready.then(go);
    const later = setTimeout(go, 700);
    return () => { stop(); clearTimeout(later); moves.forEach((m) => window.removeEventListener(m, stop)); };
  }, []);
}

function App() {
  useHash();
  return (
    <>
      <Effects />
      <Navbar />
      <main>
        <HomeHero />
        <BusinessApps />
        <StarterBand />
        <SuiteConnect />
        <CurrentSolution />
        <Pricing />
        <Vision />
        <WhyUs />
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}

export default App;
