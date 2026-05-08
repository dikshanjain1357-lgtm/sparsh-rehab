import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaPhone } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

const tags = ['Laser Therapy', 'Shockwave (ESWT)', 'Dry Needling', 'Electrotherapy', 'Sports Rehab'];

// TENS therapy — patient on table, pads attached, relaxed comfortable expression
const YOUTUBE_VIDEO_ID = 'Wo8igqC6-oY';

export default function Hero() {
  const { dark } = useTheme();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-700"
      style={{
        background: dark
          ? 'linear-gradient(135deg, #04080f 0%, #080d1c 40%, #0d1628 70%, #04080f 100%)'
          : 'linear-gradient(135deg, #dbeafe 0%, #e0f2fe 40%, #d1fae5 70%, #f0f4f8 100%)',
      }}
    >
      {/* YouTube background video */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <iframe
          src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playlist=${YOUTUBE_VIDEO_ID}`}
          allow="autoplay; encrypted-media"
          title="Hero background"
          className="absolute"
          style={{
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100vw',
            height: '56.25vw',
            minHeight: '100vh',
            minWidth: '177.78vh',
            border: 'none',
            opacity: dark ? 0.38 : 0.28,
          }}
        />
      </div>

      {/* Overlay — dark mode: cinematic dark | light mode: soft white-blue wash */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background: dark
            ? 'linear-gradient(to bottom, rgba(4,8,15,0.70) 0%, rgba(8,13,28,0.52) 55%, rgba(4,8,15,0.85) 100%)'
            : 'linear-gradient(to bottom, rgba(219,234,254,0.78) 0%, rgba(224,242,254,0.62) 55%, rgba(240,244,248,0.84) 100%)',
        }}
      />

      {/* Shimmer gradient */}
      <div
        className="absolute inset-0 opacity-15 animate-gradient"
        style={{
          background: dark
            ? 'linear-gradient(135deg, #04080f, #0d1628, #0d4a3a, #3a2a0a, #04080f)'
            : 'linear-gradient(135deg, #dbeafe, #e0f2fe, #d1fae5, #fef3c7, #dbeafe)',
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: dark
            ? `linear-gradient(rgba(212,175,55,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,.4) 1px, transparent 1px)`
            : `linear-gradient(rgba(29,111,164,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(29,111,164,.18) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          opacity: dark ? 0.03 : 0.04,
        }}
      />

      {/* Floating orbs */}
      {[
        { size: 700, top: '-5%', left: '-10%', colorDark: '#d4af37', colorLight: '#60a5fa', opacity: dark ? 0.05 : 0.18 },
        { size: 400, top: '50%', right: '-5%', colorDark: '#0d9488', colorLight: '#34d399', opacity: dark ? 0.06 : 0.15 },
      ].map((orb, i) => (
        <div key={i} className="absolute rounded-full animate-float"
          style={{
            width: orb.size, height: orb.size,
            top: orb.top, left: orb.left, right: orb.right,
            opacity: orb.opacity,
            background: `radial-gradient(circle, ${dark ? orb.colorDark : orb.colorLight}, transparent)`,
            filter: 'blur(80px)',
            animationDelay: `${i * 2}s`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black leading-tight mb-6"
          style={{
            fontFamily: "'Playfair Display', serif",
            letterSpacing: '-1px',
            color: dark ? '#ffffff' : '#1a2744',
          }}
        >
          Advanced{' '}
          <span className="bg-clip-text text-transparent"
            style={{ backgroundImage: dark
              ? 'linear-gradient(135deg, #d4af37, #e8d5a3)'
              : 'linear-gradient(135deg, #1d6fa4, #0ea5e9)' }}>
            Rehabilitation.
          </span>
          <br />
          Precision{' '}
          <span className="bg-clip-text text-transparent"
            style={{ backgroundImage: dark
              ? 'linear-gradient(135deg, #d4af37, #e8d5a3)'
              : 'linear-gradient(135deg, #0d9488, #14b8a6)' }}>
            Healing.
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-light"
          style={{ color: dark ? 'rgba(255,255,255,0.65)' : '#475569' }}
        >
          Combining cutting-edge medical technology with evidence-based physiotherapy to restore your
          movement, eliminate pain, and accelerate recovery.
        </motion.p>

        {/* Treatment tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {tags.map((tag) => (
            <span key={tag} className="text-xs font-semibold px-4 py-2 rounded-full tracking-wide"
              style={{
                background: dark ? 'rgba(212,175,55,0.07)' : 'rgba(29,111,164,0.08)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: dark ? '1px solid rgba(212,175,55,0.28)' : '1px solid rgba(29,111,164,0.22)',
                color: dark ? '#d4af37' : '#1d6fa4',
              }}>
              {tag}
            </span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link to="appointment" smooth duration={700} offset={-80}
            className="group flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base cursor-pointer transition-all duration-300 hover:scale-105"
            style={{
              background: dark
                ? 'linear-gradient(135deg, #c9a84c, #d4af37, #e8d5a3)'
                : 'linear-gradient(135deg, #1d6fa4, #0d9488)',
              boxShadow: dark
                ? '0 6px 32px rgba(212,175,55,.40)'
                : '0 6px 32px rgba(29,111,164,.30)',
              color: dark ? '#04080f' : '#ffffff',
            }}>
            <FaPhone className="text-sm group-hover:rotate-12 transition-transform" />
            Book Free Consultation
          </Link>
          <Link to="services" smooth duration={700} offset={-80}
            className="px-8 py-4 rounded-full font-semibold text-base cursor-pointer transition-all duration-300"
            style={{
              background: dark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.70)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: dark ? '1px solid rgba(212,175,55,0.25)' : '1px solid rgba(29,111,164,0.20)',
              color: dark ? '#ffffff' : '#1d6fa4',
            }}>
            Explore Treatments
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-6 mt-12 text-sm font-light"
          style={{ color: dark ? 'rgba(255,255,255,0.45)' : 'rgba(30,41,59,0.55)' }}
        >
          <span>✦ ISO Certified</span>
          <span>✦ 15+ Years Experience</span>
          <span>✦ 5000+ Patients Treated</span>
          <span>✦ Expert Physiotherapists</span>
        </motion.div>
      </div>
    </section>
  );
}
