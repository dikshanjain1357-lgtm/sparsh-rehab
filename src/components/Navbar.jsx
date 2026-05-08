import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes, FaPlus, FaPhone, FaSun, FaMoon } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../ThemeContext';

const navLinks = [
  { label: 'Home',     to: 'hero'        },
  { label: 'Services', to: 'services'    },
  { label: 'About',    to: 'whyus'       },
  { label: 'Contact',  to: 'contact'     },
];

const marqueeItems = [
  '🌟 First Consultation FREE — Book Today!',
  '⚡ Advanced Laser Therapy Now Available',
  '🏆 15+ Years of Excellence in Rehabilitation',
  '📞 Call Now: +91 99999 99999',
  '✓ ISO Certified Rehabilitation Centre',
  '🎯 5,000+ Patients Successfully Treated',
  '🔬 Evidence-Based Physiotherapy',
  '⏰ Open Mon–Sat: 8 AM–8 PM | Sun: 9 AM–2 PM',
  '💊 Dry Needling · Shockwave · Electrotherapy',
  '🏅 Award-Winning Patient Care',
];

const doubled = [...marqueeItems, ...marqueeItems];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrolledBg = dark
    ? 'rgba(4,8,15,0.88)'
    : 'rgba(255,255,255,0.92)';

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={scrolled ? {
        background: scrolledBg,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: dark ? '1px solid rgba(212,175,55,0.15)' : '1px solid rgba(29,111,164,0.12)',
        boxShadow: dark ? '0 4px 30px rgba(0,0,0,0.4)' : '0 4px 30px rgba(0,0,0,0.08)',
      } : { background: 'transparent' }}
    >
      {/* Marquee ticker */}
      <div
        className="overflow-hidden h-9 flex items-center"
        style={{
          background: 'linear-gradient(90deg, #0d9488 0%, #1d6fa4 35%, #7c3aed 65%, #d97706 100%)',
        }}
      >
        <div className="animate-marquee whitespace-nowrap flex items-center select-none">
          {doubled.map((item, i) => (
            <span key={i} className="inline-flex items-center text-white text-[11px] font-medium mx-6 opacity-90">
              {item}
              <span className="ml-6 opacity-30 font-thin">|</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main navbar row */}
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #d4af37, #c9a84c)',
              boxShadow: '0 0 20px rgba(212,175,55,.35)',
            }}
          >
            <FaPlus className="text-white text-lg" />
          </div>
          <div>
            <div
              className="font-bold text-xl leading-none tracking-wide"
              style={{ color: dark || !scrolled ? '#ffffff' : '#1a2744' }}
            >
              Sparsh
            </div>
            <div className="text-xs font-medium tracking-widest uppercase" style={{ color: '#d4af37' }}>
              Rehabilitation Centre
            </div>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth
              duration={600}
              offset={-80}
              className="text-sm font-medium tracking-wide cursor-pointer transition-colors duration-200 hover:text-[#d4af37]"
              style={{ color: dark || !scrolled ? 'rgba(255,255,255,0.80)' : '#475569' }}
            >
              {link.label}
            </Link>
          ))}

          <a
            href="tel:+919999999999"
            className="hidden lg:flex items-center gap-2 text-sm transition-colors hover:text-[#d4af37]"
            style={{ color: dark || !scrolled ? 'rgba(255,255,255,0.65)' : '#64748b' }}
          >
            <FaPhone className="text-xs" />
            +91 99999 99999
          </a>

          {/* Dark/Light toggle */}
          <button
            onClick={toggle}
            className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 hover:scale-110"
            style={{
              background: dark ? 'rgba(212,175,55,0.15)' : 'rgba(29,111,164,0.10)',
              border: dark ? '1px solid rgba(212,175,55,0.30)' : '1px solid rgba(29,111,164,0.25)',
            }}
            title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {dark
              ? <FaSun className="text-[#d4af37] text-sm" />
              : <FaMoon className="text-[#1d6fa4] text-sm" />
            }
          </button>

          <Link
            to="appointment"
            smooth
            duration={600}
            offset={-80}
            className="text-white px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #c9a84c, #d4af37)',
              boxShadow: '0 4px 18px rgba(212,175,55,.35)',
              color: '#04080f',
            }}
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile: toggle + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggle}
            className="flex items-center justify-center w-9 h-9 rounded-full"
            style={{
              background: 'rgba(212,175,55,0.15)',
              border: '1px solid rgba(212,175,55,0.30)',
            }}
          >
            {dark ? <FaSun className="text-[#d4af37] text-sm" /> : <FaMoon className="text-[#1d6fa4] text-sm" />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-xl p-2"
            style={{ color: dark || !scrolled ? '#ffffff' : '#1a2744' }}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: dark ? 'rgba(4,8,15,0.95)' : 'rgba(255,255,255,0.97)',
              borderTop: dark ? '1px solid rgba(212,175,55,0.12)' : '1px solid rgba(0,0,0,0.08)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={600}
                  offset={-80}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium cursor-pointer py-1 transition-colors hover:text-[#d4af37]"
                  style={{ color: dark ? 'rgba(255,255,255,0.80)' : '#475569' }}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+919999999999"
                className="flex items-center gap-2 text-sm"
                style={{ color: dark ? 'rgba(255,255,255,0.60)' : '#64748b' }}
              >
                <FaPhone className="text-xs" />
                +91 99999 99999
              </a>
              <Link
                to="appointment"
                smooth
                duration={600}
                offset={-80}
                onClick={() => setMenuOpen(false)}
                className="px-5 py-3 rounded-full text-sm font-bold cursor-pointer text-center"
                style={{
                  background: 'linear-gradient(135deg, #c9a84c, #d4af37)',
                  color: '#04080f',
                }}
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
