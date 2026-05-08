import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

const info = [
  { icon: FaMapMarkerAlt, label: 'Address', color: 'from-blue-500 to-cyan-400',
    value: '12, Healing Plaza, Medical Colony,\nNear City Hospital, Mumbai — 400001' },
  { icon: FaPhone, label: 'Phone', color: 'from-green-500 to-teal-400', href: 'tel:+919999999999',
    value: '+91 99999 99999\n+91 88888 88888' },
  { icon: FaEnvelope, label: 'Email', color: 'from-purple-500 to-violet-400', href: 'mailto:info@sparshrehab.in',
    value: 'info@sparshrehab.in\nappointments@sparshrehab.in' },
  { icon: FaClock, label: 'Working Hours', color: 'from-amber-500 to-yellow-400',
    value: 'Mon – Sat: 8:00 AM – 8:00 PM\nSun: 9:00 AM – 2:00 PM' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { dark } = useTheme();

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 transition-colors duration-500"
      style={{ background: dark ? '#04080f' : '#ffffff' }}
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
            Find Us
          </span>
          <h2
            className="text-4xl md:text-5xl font-black mb-5"
            style={{ fontFamily: "'Playfair Display', serif", color: dark ? '#ffffff' : '#1a2744' }}
          >
            Get In{' '}
            <span className="bg-clip-text text-transparent"
              style={{ backgroundImage: dark ? 'linear-gradient(135deg, #d4af37, #e8d5a3)' : 'linear-gradient(135deg, #1d6fa4, #0ea5e9)' }}>
              Touch
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto"
            style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#64748b' }}>
            Visit our state-of-the-art facility or reach out to schedule your consultation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 content-start">
            {info.map((item, i) => {
              const Icon = item.icon;
              const content = (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group flex gap-4 p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                  style={dark ? {
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(212,175,55,0.10)',
                  } : {
                    background: '#f8f9fb',
                    border: '1px solid #f1f5f9',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                  }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon className="text-white text-lg" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide mb-1"
                      style={{ color: dark ? 'rgba(255,255,255,0.35)' : '#94a3b8' }}>{item.label}</div>
                    <div className="text-sm font-medium leading-relaxed whitespace-pre-line"
                      style={{ color: dark ? 'rgba(255,255,255,0.75)' : '#334155' }}>{item.value}</div>
                  </div>
                </motion.div>
              );
              return item.href
                ? <a key={item.label} href={item.href} className="block no-underline">{content}</a>
                : <div key={item.label}>{content}</div>;
            })}
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-3xl overflow-hidden min-h-[350px]"
            style={dark ? {
              border: '1px solid rgba(212,175,55,0.15)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.40)',
            } : {
              border: '1px solid #e2e8f0',
              boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
            }}
          >
            <iframe
              title="Sparsh Rehabilitation Centre Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.4354!2d72.8270831!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8d3f7c8f0a9%3A0x7b4e0c8d4f8e0a0b!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 350, filter: dark ? 'invert(0.92) hue-rotate(180deg) saturate(0.8)' : 'none' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
