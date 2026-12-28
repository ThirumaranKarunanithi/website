import { useState, useEffect } from 'react';
import { SoundToggle } from './fx/Effects';
import { motion, AnimatePresence } from 'framer-motion';
import logoOrange from '../assets/logo-software-orange.webp';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Business apps', href: '#business-apps', highlight: true },
  { label: 'Suite', href: '#suite' },
  { label: 'All products', href: '#solutions' },
  { label: 'Magizhchi PA', href: '#product-pa' },
  { label: 'Starter', href: '/starter/' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`site-nav${scrolled ? ' is-on' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 24px',
        transition: 'all 0.3s ease',
        background: scrolled
          ? undefined
          : 'transparent',
        backdropFilter: 'none',
        borderBottom: scrolled
          ? '1px solid rgba(230, 184, 102, .5)'
          : '1px solid transparent',
      }}
    >
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 72,
      }}>
        <a href="#hero" className="nav-brand" aria-label="Magizhchi Software, home" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', flex: 'none', opacity: scrolled ? 1 : 0, transform: scrolled ? 'none' : 'translateY(-6px) scale(.9)', pointerEvents: scrolled ? 'auto' : 'none', transition: 'opacity .35s ease, transform .35s ease' }}>
          <span className="nav-brand-badge"><img src={logoOrange} alt="" className="nav-brand-hop" style={{ height: 52, width: 52, display: 'block', borderRadius: '50%', boxShadow: '0 6px 16px -6px rgba(194,65,12,.55), 0 0 0 3px rgba(255,255,255,.9)' }} /><span className="nav-brand-floor" aria-hidden="true" /></span>
          <span className="nav-brand-name" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
            <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 20, letterSpacing: '-0.02em', backgroundImage: 'linear-gradient(90deg, #F2601A, #E0401C)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Magizhchi</span>
            <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 12.5, letterSpacing: '0.16em', color: '#FFD9A0', textTransform: 'uppercase' }}>Software</span>
          </span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="nav-desktop">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                color: link.highlight ? '#FFC46B' : '#FFEBCB',
                textDecoration: 'none',
                fontSize: 14,
                fontWeight: link.highlight ? 800 : 600,
                padding: '8px 16px',
                borderRadius: link.highlight ? 20 : 8,
                background: link.highlight ? 'rgba(255, 196, 107, .14)' : 'transparent',
                border: link.highlight ? '1px solid rgba(255, 196, 107, .45)' : '1px solid transparent',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.target.style.color = '#FFFFFF';
                e.target.style.background = 'rgba(255,107,26,0.15)';
              }}
              onMouseLeave={e => {
                e.target.style.color = link.highlight ? '#FFC46B' : '#FFEBCB';
                e.target.style.background = link.highlight ? 'rgba(255, 196, 107, .14)' : 'transparent';
              }}
            >
              {link.label}
            </a>
          ))}
          <SoundToggle style={{ marginLeft: 8 }} />
        </div>

        <span className="nav-sound-m" style={{ marginLeft: 'auto', marginRight: 10 }}><SoundToggle /></span>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="nav-mobile-btn"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
            padding: 8,
          }}
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              animate={{
                rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
                y: menuOpen && i === 0 ? 10 : menuOpen && i === 2 ? -10 : 0,
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
              style={{
                display: 'block',
                width: 24,
                height: 2,
                background: '#FFD48A',
                borderRadius: 2,
                transformOrigin: 'center',
              }}
            />
          ))}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: '#FFF6E8',
              borderTop: '1px solid var(--border)',
              padding: '16px 24px',
            }}
          >
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block',
                  padding: '12px 0',
                  color: '#0F172A',
                  textDecoration: 'none',
                  fontSize: 16,
                  fontWeight: 600,
                  borderBottom: '1px solid var(--border)',
                }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-mobile-btn { display: none !important; }
        .nav-desktop a { white-space: nowrap; }
        @media (max-width: 1190px) { .nav-desktop { gap: 0 !important; } .nav-desktop a { padding: 8px 10px !important; } }
        .nav-sound-m { display: none; }
        @media (max-width: 1000px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
          .nav-sound-m { display: inline-flex; }
        }
      `}</style>
    </motion.nav>
  );
}
