import Backdrop from './fx/Backdrop';
import { STORY } from './fx/story';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import logoMagizhchi from '../assets/logo-magizhchi-orange.webp';
import { upright } from '../journey/rooms';
import oldVision from '../assets/vision_future.webp';

const visionImage = upright('id').src || oldVision;

export default function Vision() {
  const [ref, inView] = useInView(0.02);

  return (
    <section
      id="vision" data-bd
      ref={ref}
      style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #FFFFFF 40%, #FFFDEB 75%, #FFE8D6 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Backdrop {...STORY.vision} />
      

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
        }}
        className="vision-grid"
        >
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="section-tag">Our Vision</div>
            <h2 className="section-title">
              Empowering Businesses with{' '}
              Smart Digital Tools
            </h2>
            <p style={{ fontSize: 17, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              To empower businesses of all sizes with easy-to-use, powerful digital tools
              that eliminate complexity and enable smarter decision-making — today and tomorrow.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                'Eliminate complexity from business operations',
                'Enable smarter, data-driven decisions',
                'Unify all tools into one seamless platform',
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    fontSize: 15,
                    color: 'var(--text-primary)',
                  }}
                >
                  <div style={{
                    width: 20, height: 20,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #FF6B1A, #FF8C42)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: 10,
                    fontWeight: 700,
                    color: 'white',
                  }}>
                    ✓
                  </div>
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
          >
            <div style={{
              position: 'relative',
              borderRadius: 24,
              overflow: 'hidden',
              boxShadow: '0 30px 60px rgba(0,0,0,0.08), 0 0 40px rgba(255, 107, 26, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              borderTop: '2px solid #FFFFFF',
              borderLeft: '2px solid #FFFFFF',
            }}>
              <img 
                src={visionImage} 
                alt="One tall golden key on a round stage in an orange and ivory suede hall" 
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transform: 'scale(1.02)' 
                }} 
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(255,107,26,0.15) 0%, transparent 100%)',
                pointerEvents: 'none'
              }}/>
            </div>
            {/* Glow dot */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '100%',
              height: '100%',
              background: 'rgba(255, 107, 26, 0.15)',
              filter: 'blur(80px)',
              zIndex: -1,
            }} />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .vision-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
