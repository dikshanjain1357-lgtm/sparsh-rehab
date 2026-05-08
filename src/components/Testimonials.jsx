import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

const testimonials = [
  { name: 'Priya Sharma', role: 'Homemaker, 45 yrs', avatar: 'PS', rating: 5, condition: 'Frozen Shoulder',
    text: 'After 8 months of shoulder pain, I was unable to lift my arm above my head. Just 10 sessions of laser therapy and manual therapy at Sparsh completely transformed my life. The team is professional, caring and truly expert.' },
  { name: 'Rahul Mehta', role: 'Software Engineer, 32 yrs', avatar: 'RM', rating: 5, condition: 'Chronic Back Pain',
    text: "I had severe lower back pain from sitting at a desk all day. The dry needling sessions gave me relief I hadn't felt in years. The therapists explain everything thoroughly. Highly recommend Sparsh to anyone dealing with chronic pain." },
  { name: 'Coach Arjun Singh', role: 'Sports Coach, 38 yrs', avatar: 'AS', rating: 5, condition: 'ACL Rehabilitation',
    text: 'Post ACL surgery, I was desperate to get back to coaching. The sports rehabilitation program at Sparsh is world-class. Progressive, systematic, and tailored to my goals. Returned to full activity in record time.' },
  { name: 'Deepa Nair', role: 'Teacher, 51 yrs', avatar: 'DN', rating: 5, condition: 'Plantar Fasciitis',
    text: 'Shockwave therapy at Sparsh resolved my 2-year-old plantar fasciitis in just 4 sessions. No more morning heel pain. The state-of-the-art equipment and friendly staff make every visit pleasant and effective.' },
];

const colors = ['from-blue-500 to-cyan-400', 'from-purple-500 to-violet-400', 'from-green-500 to-teal-400', 'from-rose-500 to-pink-400'];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);
  const { dark } = useTheme();

  useEffect(() => {
    const timer = setInterval(() => setActive((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const cardStyle = dark
    ? { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,175,55,0.10)', backdropFilter: 'blur(10px)' }
    : { background: '#ffffff', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' };

  return (
    <section
      id="testimonials"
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
            Patient Stories
          </span>
          <h2
            className="text-4xl md:text-5xl font-black mb-5"
            style={{ fontFamily: "'Playfair Display', serif", color: dark ? '#ffffff' : '#1a2744' }}
          >
            Real People,{' '}
            <span className="bg-clip-text text-transparent"
              style={{ backgroundImage: dark ? 'linear-gradient(135deg, #d4af37, #e8d5a3)' : 'linear-gradient(135deg, #1d6fa4, #0ea5e9)' }}>
              Real Results
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto"
            style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#64748b' }}>
            Thousands of patients have reclaimed their lives at Sparsh Rehabilitation Centre.
          </p>
        </motion.div>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              style={cardStyle}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, ri) => (
                  <FaStar key={ri} className="text-amber-400 text-sm" />
                ))}
              </div>
              <FaQuoteLeft className="text-2xl mb-3" style={{ color: dark ? 'rgba(212,175,55,0.30)' : '#bfdbfe' }} />
              <p className="text-sm leading-relaxed flex-1 mb-5 italic"
                style={{ color: dark ? 'rgba(255,255,255,0.60)' : '#475569' }}>
                "{t.text}"
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${colors[i]} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-xs font-bold">{t.avatar}</span>
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: dark ? '#ffffff' : '#1a2744' }}>{t.name}</div>
                  <div className="text-xs" style={{ color: dark ? 'rgba(255,255,255,0.40)' : '#94a3b8' }}>{t.role}</div>
                  <div className="text-xs font-medium" style={{ color: '#d4af37' }}>{t.condition}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <div className="rounded-3xl p-6" style={cardStyle}>
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonials[active].rating }).map((_, ri) => (
                <FaStar key={ri} className="text-amber-400 text-sm" />
              ))}
            </div>
            <FaQuoteLeft className="text-2xl mb-3" style={{ color: dark ? 'rgba(212,175,55,0.30)' : '#bfdbfe' }} />
            <p className="text-sm leading-relaxed italic mb-5"
              style={{ color: dark ? 'rgba(255,255,255,0.60)' : '#475569' }}>
              "{testimonials[active].text}"
            </p>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${colors[active]} flex items-center justify-center`}>
                <span className="text-white text-xs font-bold">{testimonials[active].avatar}</span>
              </div>
              <div>
                <div className="font-bold text-sm" style={{ color: dark ? '#ffffff' : '#1a2744' }}>{testimonials[active].name}</div>
                <div className="text-xs" style={{ color: dark ? 'rgba(255,255,255,0.40)' : '#94a3b8' }}>{testimonials[active].role}</div>
                <div className="text-xs font-medium" style={{ color: '#d4af37' }}>{testimonials[active].condition}</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-5">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)}
                className="h-2.5 rounded-full transition-all"
                style={{ width: i === active ? 24 : 10, background: i === active ? '#d4af37' : dark ? 'rgba(255,255,255,0.20)' : '#cbd5e1' }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
