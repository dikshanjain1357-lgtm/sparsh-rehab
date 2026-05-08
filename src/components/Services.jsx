import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaTimes, FaCheckCircle } from 'react-icons/fa';
import { GiLaserBurst, GiSoundWaves, GiSyringe } from 'react-icons/gi';
import { MdElectricBolt, MdSportsGymnastics } from 'react-icons/md';
import { FaHandsHelping } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

const services = [
  {
    id: 1, icon: GiLaserBurst, color: 'from-red-500 to-orange-400', glow: 'shadow-red-500/30',
    title: 'Laser Therapy', tagline: 'Photobiomodulation for Deep Healing',
    short: 'Low-level laser therapy (LLLT) stimulates tissue repair, reduces inflammation, and accelerates cellular regeneration.',
    details: ['Class IV therapeutic laser technology', 'Penetrates 5–7 cm into deep tissue', 'Reduces pain and inflammation rapidly', 'Accelerates wound and tissue healing', 'Non-invasive, no side effects', 'Conditions: tendinopathy, arthritis, muscle strains'],
    duration: '20–30 min per session', sessions: '6–12 sessions recommended',
  },
  {
    id: 2, icon: GiSoundWaves, color: 'from-blue-500 to-cyan-400', glow: 'shadow-blue-500/30',
    title: 'Shockwave Therapy', tagline: 'Extracorporeal ESWT for Chronic Pain',
    short: "High-energy acoustic waves break down calcifications, stimulate collagen, and trigger the body's natural healing response.",
    details: ['Radial & focused shockwave options', 'Breaks down calcific deposits', 'Stimulates collagen production', 'Improves blood circulation in tissue', 'Effective for chronic tendinopathies', 'Conditions: plantar fasciitis, tennis elbow, shoulder calcification'],
    duration: '15–20 min per session', sessions: '3–5 sessions recommended',
  },
  {
    id: 3, icon: GiSyringe, color: 'from-green-500 to-teal-400', glow: 'shadow-green-500/30',
    title: 'Dry Needling', tagline: 'Trigger Point Release & Myofascial Therapy',
    short: 'Fine monofilament needles are inserted into myofascial trigger points to release muscle tension and restore function.',
    details: ['Inactivates hyperirritable trigger points', 'Relieves deep muscle tension immediately', 'Improves range of motion', 'Neurophysiological pain modulation', 'Used alongside manual therapy', 'Conditions: neck pain, low back pain, headaches'],
    duration: '20–40 min per session', sessions: '4–8 sessions recommended',
  },
  {
    id: 4, icon: MdElectricBolt, color: 'from-yellow-500 to-amber-400', glow: 'shadow-yellow-500/30',
    title: 'Electrotherapy', tagline: 'TENS, IFT & Ultrasound Modalities',
    short: 'Precisely calibrated electrical currents reduce pain, stimulate nerve re-education, and accelerate muscle recovery.',
    details: ['TENS, IFT, Russian stimulation', 'Therapeutic ultrasound (1 & 3 MHz)', 'Neuromuscular electrical stimulation (NMES)', 'Pain gate mechanism activation', 'Post-surgical muscle re-education', 'Conditions: nerve injuries, chronic pain, edema'],
    duration: '20–30 min per session', sessions: '8–15 sessions recommended',
  },
  {
    id: 5, icon: FaHandsHelping, color: 'from-purple-500 to-violet-400', glow: 'shadow-purple-500/30',
    title: 'Manual Therapy', tagline: 'Joint Mobilisation & Manipulation',
    short: 'Skilled hands-on techniques restore joint mobility, reduce stiffness, and treat musculoskeletal dysfunction.',
    details: ['Maitland & Mulligan joint mobilization', 'Spinal manipulation techniques', 'Soft tissue mobilisation (STM)', 'Myofascial release therapy', 'Post-fracture stiffness management', 'Conditions: frozen shoulder, spinal dysfunction, post-op rehab'],
    duration: '30–45 min per session', sessions: '6–10 sessions recommended',
  },
  {
    id: 6, icon: MdSportsGymnastics, color: 'from-pink-500 to-rose-400', glow: 'shadow-pink-500/30',
    title: 'Sports Rehabilitation', tagline: 'Return-to-Sport Performance Programs',
    short: 'Structured sport-specific rehabilitation protocols to safely return athletes to peak performance after injury.',
    details: ['Biomechanical movement analysis', 'Progressive load management protocols', 'Proprioception and balance retraining', 'Sport-specific strength conditioning', 'Injury prevention screening', 'Conditions: ACL/PCL injuries, ankle sprains, rotator cuff'],
    duration: '45–60 min per session', sessions: '12–20 sessions recommended',
  },
];

function ServiceModal({ service, onClose, dark }) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(4,8,15,0.88)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="rounded-3xl p-8 max-w-lg w-full shadow-2xl"
        style={{
          background: dark ? '#0d1628' : '#ffffff',
          border: dark ? '1px solid rgba(212,175,55,0.18)' : '1px solid rgba(0,0,0,0.08)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg ${service.glow}`}>
              <Icon className="text-white text-2xl" />
            </div>
            <div>
              <h3 className="font-bold text-xl" style={{ color: dark ? '#ffffff' : '#1a2744' }}>{service.title}</h3>
              <p className="text-sm" style={{ color: '#d4af37' }}>{service.tagline}</p>
            </div>
          </div>
          <button onClick={onClose} className="transition-colors p-1" style={{ color: dark ? 'rgba(255,255,255,0.40)' : '#94a3b8' }}>
            <FaTimes className="text-xl" />
          </button>
        </div>

        <p className="text-sm leading-relaxed mb-6" style={{ color: dark ? 'rgba(255,255,255,0.65)' : '#475569' }}>{service.short}</p>

        <div className="space-y-2 mb-6">
          {service.details.map((detail) => (
            <div key={detail} className="flex items-start gap-3">
              <FaCheckCircle className="text-sm mt-0.5 flex-shrink-0" style={{ color: '#d4af37' }} />
              <span className="text-sm" style={{ color: dark ? 'rgba(255,255,255,0.75)' : '#374151' }}>{detail}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {[['Duration', service.duration], ['Course', service.sessions]].map(([label, val]) => (
            <div key={label} className="rounded-xl px-4 py-3 text-center"
              style={{ background: dark ? 'rgba(255,255,255,0.05)' : '#f0f4f8', border: dark ? '1px solid rgba(212,175,55,0.15)' : '1px solid #e2e8f0' }}>
              <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#d4af37' }}>{label}</div>
              <div className="text-sm font-medium" style={{ color: dark ? '#ffffff' : '#1a2744' }}>{val}</div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-full font-bold text-sm transition-all hover:scale-[1.02]"
          style={{ background: 'linear-gradient(135deg, #c9a84c, #d4af37)', color: '#04080f', boxShadow: '0 4px 20px rgba(212,175,55,.35)' }}
        >
          Book This Treatment
        </button>
      </motion.div>
    </motion.div>
  );
}

function ServiceCard({ service, index, onClick, dark }) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={() => onClick(service)}
      className="group cursor-pointer rounded-3xl p-6 transition-all duration-300"
      style={dark ? {
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(10px)',
      } : {
        background: '#ffffff',
        border: '1px solid #f1f5f9',
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
      }}
    >
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg ${service.glow} group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="text-white text-2xl" />
      </div>

      <h3 className="font-bold text-lg mb-1 transition-colors"
        style={{ color: dark ? '#ffffff' : '#1a2744' }}>
        {service.title}
      </h3>
      <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: '#d4af37' }}>
        {service.tagline}
      </p>
      <p className="text-sm leading-relaxed mb-5"
        style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#64748b' }}>
        {service.short}
      </p>

      <div className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all" style={{ color: '#c9a84c' }}>
        <span>Learn More</span>
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { dark } = useTheme();

  return (
    <section
      id="services"
      ref={ref}
      className="py-24 transition-colors duration-500"
      style={{ background: dark ? '#080d1c' : '#f8f9fb' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest mb-4"
            style={{ background: dark ? 'rgba(212,175,55,0.12)' : 'rgba(29,111,164,0.08)', color: dark ? '#d4af37' : '#1d6fa4' }}
          >
            Our Treatments
          </span>
          <h2
            className="text-4xl md:text-5xl font-black mb-5"
            style={{ fontFamily: "'Playfair Display', serif", color: dark ? '#ffffff' : '#1a2744' }}
          >
            World-Class{' '}
            <span className="bg-clip-text text-transparent"
              style={{ backgroundImage: dark ? 'linear-gradient(135deg, #d4af37, #e8d5a3)' : 'linear-gradient(135deg, #1d6fa4, #0ea5e9)' }}>
              Rehabilitation
            </span>
            <br />Technologies
          </h2>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#64748b' }}>
            Each treatment is backed by clinical evidence and delivered by certified specialists using the latest medical-grade equipment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} onClick={setSelected} dark={dark} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ServiceModal service={selected} onClose={() => setSelected(null)} dark={dark} />}
      </AnimatePresence>
    </section>
  );
}
