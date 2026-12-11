import Backdrop from './fx/Backdrop';
import { STORY } from './fx/story';
import { motion } from 'framer-motion';
import SuiteTierBar from './business/SuiteTierBar';
import ProductCards from './business/ProductCards';

// Our Products: every Suite app as one compact card, in Suite order (assistant, department apps, tools).
export default function CurrentSolution() {
  return (
    <section id="solutions" data-bd className="pc-section">
      <Backdrop {...STORY.products} />
      <div className="biz-wrap" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          className="pc-intro"
          initial={{ y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="biz-h2">Our Products</h2>
          <p className="biz-lead">Every app in the Magizhchi Business Suite: what it does for you, and where to open it.</p>
        </motion.div>
        <SuiteTierBar />
        <ProductCards />
      </div>
    </section>
  );
}
