import './index.css';
import Navbar from './components/Navbar';
import HomeHero from './components/business/HomeHero';
import Vision from './components/Vision';
import CurrentSolution from './components/CurrentSolution';
import WhyUs from './components/WhyUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import BusinessApps from './components/business/BusinessApps';
import SuiteConnect from './components/business/SuiteConnect';
import Pricing from './components/business/Pricing';
import Effects from './components/fx/Effects';

// Order: what we sell first (business apps for each trade), then the Suite that connects them, each Suite app in
// detail, the prices, and why us. The old "Upcoming products" block is retired: its apps are live or listed
// under Business apps now.
function App() {
  return (
    <>
      <Effects />
      <Navbar />
      <main>
        <HomeHero />
        <BusinessApps />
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
