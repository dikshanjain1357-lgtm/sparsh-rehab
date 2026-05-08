import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaTimes, FaArrowRight, FaPhone } from 'react-icons/fa';

const DURATION = 6500;

const services = [
  { emoji: '⚡', label: 'Laser Therapy',    desc: 'Photobiomodulation',    color: '#38bdf8', bg: 'rgba(56,189,248,0.12)'  },
  { emoji: '🎯', label: 'Shockwave ESWT',  desc: 'Precision healing',      color: '#14b8a6', bg: 'rgba(20,184,166,0.12)'  },
  { emoji: '💉', label: 'Dry Needling',    desc: 'Trigger point therapy',  color: '#a78bfa', bg: 'rgba(167,139,250,0.12)' },
  { emoji: '⚙️', label: 'Electrotherapy', desc: 'Therapeutic stimulation', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)'  },
];

export default function SplashAd({ onClose }) {
  const [progress, setProgress] = useState(0);
  const [showSkip, setShowSkip] = useState(false);
  const [phase, setPhase] = useState(0);

  const handleClose = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    const t1 = setTimeout(() => setShowSkip(true), 2000);
    const t2 = setTimeout(() => setPhase(1), 1600);
    const t3 = setTimeout(() => setPhase(2), 3900);
    const t4 = setTimeout(handleClose, DURATION);

    let elapsed = 0;
    const iv = setInterval(() => {
      elapsed += 100;
      setProgress(Math.min((elapsed / DURATION) * 100, 100));
    }, 100);

    return () => { [t1, t2, t3, t4].forEach(clearTimeout); clearInterval(iv); };
  }, [handleClose]);

  const remaining = Math.max(0, Math.ceil((DURATION - (progress * DURATION / 100)) / 1000));

  return (
    <motion.div
      key="splash"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.7 } }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #050d1a 0%, #0a1628 25%, #0f2040 55%, #0b2d3a 80%, #050d1a 100%)' }}
    >
      {/* Animated multi-color gradient overlay */}
      <div
        className="absolute inset-0 opacity-45 animate-gradient"
        style={{ background: 'linear-gradient(135deg, #0a1628, #0f3460, #0d9488, #7c3aed, #d97706, #0a1628)' }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '36px 36px' }}
      />

      {/* Floating colour orbs */}
      <div className="absolute top-[7%]  left-[3%]  w-96 h-96 rounded-full animate-float"
        style={{ background: 'radial-gradient(circle, #14b8a6, transparent)', filter: 'blur(70px)', opacity: 0.22 }} />
      <div className="absolute bottom-[8%]  right-[5%]  w-72 h-72 rounded-full animate-float-delay"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', filter: 'blur(55px)', opacity: 0.2 }} />
      <div className="absolute top-[38%] right-[10%] w-52 h-52 rounded-full animate-float-delay2"
        style={{ background: 'radial-gradient(circle, #f59e0b, transparent)', filter: 'blur(45px)', opacity: 0.18 }} />
      <div className="absolute bottom-[30%] left-[12%] w-44 h-44 rounded-full animate-float"
        style={{ background: 'radial-gradient(circle, #38bdf8, transparent)', filter: 'blur(38px)', opacity: 0.16 }} />
      <div className="absolute top-[20%] right-[28%] w-36 h-36 rounded-full animate-float-delay2"
        style={{ background: 'radial-gradient(circle, #f43f5e, transparent)', filter: 'blur(32px)', opacity: 0.12 }} />

      {/* Skip button */}
      <AnimatePresence>
        {showSkip && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute top-5 right-5 z-10 flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-all group"
          >
            Skip <FaTimes className="text-xs group-hover:rotate-90 transition-transform duration-200" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Main content ── */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto w-full">

        {/* Welcome badge */}
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: '#2dd4bf' }}>
            Welcome to Excellence in Care
          </span>
        </motion.div>

        {/* Logo icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, type: 'spring', stiffness: 180 }}
          className="flex justify-center mb-6"
        >
          <div
            className="w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center animate-pulse-glow"
            style={{
              background: 'linear-gradient(135deg, #38bdf8, #14b8a6)',
              boxShadow: '0 0 60px rgba(20,184,166,.6), 0 0 120px rgba(20,184,166,.3)',
            }}
          >
            <FaPlus className="text-white text-4xl" />
          </div>
        </motion.div>

        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
        >
          <div
            className="text-7xl md:text-8xl lg:text-[9rem] font-black leading-none tracking-tight mb-3"
            style={{
              backgroundImage: 'linear-gradient(135deg, #ffffff 0%, #38bdf8 35%, #14b8a6 65%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            SPARSH
          </div>
          <div
            className="text-sm md:text-base font-semibold tracking-[0.45em] uppercase mb-1"
            style={{ color: '#2dd4bf' }}
          >
            Rehabilitation Centre
          </div>
          <div className="text-white/40 text-xs tracking-[0.18em] uppercase">
            Where Healing Meets Innovation
          </div>
        </motion.div>

        {/* Phase 1 — Service cards */}
        <AnimatePresence>
          {phase >= 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-9 grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {services.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 42, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.14, duration: 0.55, type: 'spring' }}
                  className="rounded-2xl p-4 text-center"
                  style={{
                    background: s.bg,
                    border: `1px solid ${s.color}35`,
                    backdropFilter: 'blur(14px)',
                  }}
                >
                  <div className="text-3xl mb-2">{s.emoji}</div>
                  <div className="text-xs font-bold mb-1" style={{ color: s.color }}>{s.label}</div>
                  <div className="text-white/40 text-[10px]">{s.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 2 — CTA */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-10"
            >
              <div
                className="inline-flex items-center gap-2 text-white text-xs px-6 py-2 rounded-full mb-4 font-bold tracking-wide"
                style={{
                  background: 'linear-gradient(135deg, #d97706, #f59e0b)',
                  boxShadow: '0 0 30px rgba(245,158,11,.55)',
                }}
              >
                🎉 LIMITED TIME — First Consultation FREE
              </div>

              <div className="text-2xl md:text-3xl font-black text-white mb-6">
                Your Recovery Starts{' '}
                <span style={{ color: '#14b8a6' }}>Today</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.06, boxShadow: '0 14px 50px rgba(20,184,166,.65)' }}
                whileTap={{ scale: 0.97 }}
                onClick={handleClose}
                className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold text-white text-base"
                style={{
                  background: 'linear-gradient(135deg, #1d6fa4, #0d9488, #14b8a6)',
                  boxShadow: '0 8px 40px rgba(13,149,136,.5)',
                }}
              >
                <FaPhone className="text-sm" />
                Book Free Consultation
                <FaArrowRight className="text-sm" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center gap-5 mt-8 text-white/35 text-xs"
        >
          <span>✓ ISO Certified</span>
          <span>✓ 15+ Years Experience</span>
          <span>✓ 5000+ Patients</span>
          <span>✓ Expert Physiotherapists</span>
        </motion.div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/5">
        <div
          className="h-full transition-all ease-linear"
          style={{
            width: `${progress}%`,
            transitionDuration: '100ms',
            background: 'linear-gradient(90deg, #1d6fa4, #0d9488, #14b8a6, #f59e0b, #8b5cf6)',
          }}
        />
      </div>

      {/* Countdown */}
      {remaining > 0 && (
        <div className="absolute bottom-4 right-6 text-white/25 text-xs font-mono tabular-nums">
          {remaining}s
        </div>
      )}
    </motion.div>
  );
}
