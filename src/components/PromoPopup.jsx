import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaPhone, FaArrowRight, FaStar, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-scroll';

const features = [
  { icon: '🏥', label: 'Expert\nTherapists' },
  { icon: '⚡', label: 'Latest\nTechnology' },
  { icon: '🎯', label: 'Proven\nResults' },
];

const benefits = [
  'No hidden charges — 100% transparent',
  'Personalised therapy plan included',
  'ISO-certified safe treatments',
];

export default function PromoPopup({ onClose }) {
  const [phone, setPhone] = useState('');

  return (
    <AnimatePresence>
      <motion.div
        key="promo-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
        style={{ background: 'rgba(5,13,26,0.82)', backdropFilter: 'blur(12px)' }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          key="promo-card"
          initial={{ opacity: 0, scale: 0.78, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.88, y: 24 }}
          transition={{ type: 'spring', damping: 22, stiffness: 290 }}
          className="relative w-full max-w-sm rounded-3xl overflow-hidden"
          style={{
            boxShadow: '0 30px 80px rgba(0,0,0,.65), 0 0 80px rgba(13,149,136,.18)',
          }}
        >
          {/* ── Header ── */}
          <div
            className="relative px-7 pt-9 pb-7 text-center overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0f3460 50%, #0b3d42 100%)' }}
          >
            {/* Decorative orbs inside header */}
            <div className="absolute -top-4 -right-4 w-36 h-36 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, #14b8a6, transparent)', filter: 'blur(32px)', opacity: 0.35 }} />
            <div className="absolute -bottom-4 -left-4 w-28 h-28 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', filter: 'blur(28px)', opacity: 0.3 }} />
            <div className="absolute top-1/2 right-1/4 w-20 h-20 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, #f59e0b, transparent)', filter: 'blur(22px)', opacity: 0.2 }} />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 hover:text-white transition-all"
            >
              <FaTimes className="text-xs" />
            </button>

            {/* Offer badge */}
            <div
              className="relative z-10 inline-block text-white text-[10px] px-5 py-1.5 rounded-full mb-4 font-bold tracking-widest uppercase"
              style={{ background: 'linear-gradient(135deg, #d97706, #f59e0b)', boxShadow: '0 0 20px rgba(245,158,11,.4)' }}
            >
              ✨ Special Offer
            </div>

            {/* Stars */}
            <div className="relative z-10 flex justify-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.08 * i, type: 'spring' }}
                >
                  <FaStar className="text-amber-400 text-sm" />
                </motion.div>
              ))}
            </div>

            <h2 className="relative z-10 text-3xl font-black text-white mb-2">
              First Visit{' '}
              <span style={{ color: '#2dd4bf' }}>FREE!</span>
            </h2>
            <p className="relative z-10 text-white/55 text-xs leading-relaxed">
              Experience premium rehabilitation — your first consultation is completely on us.
            </p>
          </div>

          {/* ── Feature strip ── */}
          <div className="grid grid-cols-3 border-b border-slate-100" style={{ background: '#f8fafc' }}>
            {features.map((f, i) => (
              <div
                key={f.label}
                className={`py-4 px-3 text-center ${i < features.length - 1 ? 'border-r border-slate-100' : ''}`}
              >
                <div className="text-2xl mb-1">{f.icon}</div>
                <div className="text-[10px] font-semibold text-slate-500 whitespace-pre-line leading-tight">{f.label}</div>
              </div>
            ))}
          </div>

          {/* ── Body ── */}
          <div className="bg-white px-7 py-6">
            {/* Benefits list */}
            <div className="space-y-2 mb-5">
              {benefits.map((b) => (
                <div key={b} className="flex items-center gap-2.5">
                  <FaCheckCircle className="flex-shrink-0 text-xs" style={{ color: '#0d9488' }} />
                  <span className="text-slate-600 text-xs">{b}</span>
                </div>
              ))}
            </div>

            {/* Phone input row */}
            <div className="flex gap-2 mb-4">
              <div className="flex-1 relative">
                <FaPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                <input
                  type="tel"
                  placeholder="Your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 transition-colors outline-none"
                  style={{ border: '2px solid #e2e8f0' }}
                  onFocus={(e) => (e.target.style.borderColor = '#14b8a6')}
                  onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
                />
              </div>
              <button
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0 transition-opacity hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #0d9488, #14b8a6)' }}
              >
                <FaArrowRight className="text-sm" />
              </button>
            </div>

            {/* Main CTA */}
            <Link
              to="appointment"
              smooth
              duration={700}
              offset={-80}
              onClick={onClose}
              className="block w-full text-center py-3.5 rounded-xl text-white font-bold text-sm cursor-pointer transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #1d6fa4, #0d9488)',
                boxShadow: '0 4px 22px rgba(13,149,136,.38)',
              }}
            >
              Book My Free Consultation →
            </Link>

            <p className="text-center text-slate-400 text-[10px] mt-3 leading-relaxed">
              No credit card required · Free cancellation · No obligation
            </p>

            <button
              onClick={onClose}
              className="block w-full text-center text-slate-400 hover:text-slate-600 text-xs mt-2 py-1 transition-colors cursor-pointer"
            >
              No thanks, I'll pay later
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
