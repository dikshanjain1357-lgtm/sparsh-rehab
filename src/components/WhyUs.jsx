import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaMicroscope, FaUserMd, FaClipboardList, FaAward } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

const features = [
  { icon: FaMicroscope, color: 'from-blue-500 to-cyan-400', title: 'Latest Technology',
    desc: 'We invest in the most advanced medical-grade rehabilitation equipment — Class IV lasers, ESWT machines, and precision electrotherapy devices.' },
  { icon: FaUserMd, color: 'from-purple-500 to-violet-400', title: 'Certified Specialists',
    desc: 'Our team holds international certifications in physiotherapy, dry needling, manual therapy, and sports rehabilitation.' },
  { icon: FaClipboardList, color: 'from-green-500 to-teal-400', title: 'Personalised Plans',
    desc: 'Every patient receives a comprehensive assessment and a bespoke, goal-oriented treatment plan tailored to their condition.' },
  { icon: FaAward, color: 'from-yellow-500 to-amber-400', title: 'Proven Results',
    desc: '98% patient satisfaction rate backed by clinical outcomes tracking, follow-up reviews, and independent patient testimonials.' },
];

const steps = [
  { step: '01', title: 'Comprehensive Assessment', desc: 'Detailed biomechanical, neurological, and functional evaluation by our specialists to identify the root cause.' },
  { step: '02', title: 'Custom Treatment Plan', desc: 'Evidence-based, personalised treatment protocol combining the most effective modalities for your specific condition.' },
  { step: '03', title: 'Guided Recovery', desc: 'Progressive, supervised rehabilitation with regular outcome measurement and plan adjustments until full recovery.' },
];

export default function WhyUs() {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const inView1 = useInView(ref1, { once: true, margin: '-80px' });
  const inView2 = useInView(ref2, { once: true, margin: '-80px' });
  const { dark } = useTheme();

  return (
    <>
      {/* Why Choose Us */}
      <section
        id="whyus"
        ref={ref1}
        className="py-24 transition-colors duration-500"
        style={{ background: dark ? '#04080f' : '#ffffff' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView1 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span
              className="inline-block text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest mb-4"
              style={{ background: dark ? 'rgba(212,175,55,0.12)' : 'rgba(29,111,164,0.08)', color: dark ? '#d4af37' : '#1d6fa4' }}
            >
              Why Choose Sparsh
            </span>
            <h2
              className="text-4xl md:text-5xl font-black mb-5"
              style={{ fontFamily: "'Playfair Display', serif", color: dark ? '#ffffff' : '#1a2744' }}
            >
              The Sparsh{' '}
              <span className="bg-clip-text text-transparent"
                style={{ backgroundImage: dark ? 'linear-gradient(135deg, #d4af37, #e8d5a3)' : 'linear-gradient(135deg, #1d6fa4, #0ea5e9)' }}>
                Difference
              </span>
            </h2>
            <p className="text-lg max-w-2xl mx-auto"
              style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#64748b' }}>
              We don't just treat symptoms — we address the root cause and restore your quality of life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView1 ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group text-center p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2"
                  style={dark ? {
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(212,175,55,0.10)',
                  } : {
                    background: '#ffffff',
                    border: '1px solid #f1f5f9',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                  }}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white text-2xl" />
                  </div>
                  <h3 className="font-bold text-lg mb-3" style={{ color: dark ? '#ffffff' : '#1a2744' }}>{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: dark ? 'rgba(255,255,255,0.50)' : '#64748b' }}>{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="howitworks"
        ref={ref2}
        className="py-24 overflow-hidden transition-colors duration-500"
        style={{
          background: dark
            ? 'linear-gradient(135deg, #080d1c, #0d1628, #0f2040)'
            : 'linear-gradient(135deg, #e8f4fd, #f0f9ff, #e8f7f5)',
        }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span
              className="inline-block text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest mb-4"
              style={{ background: dark ? 'rgba(212,175,55,0.12)' : 'rgba(13,149,136,0.10)', color: dark ? '#d4af37' : '#0d9488' }}
            >
              Our Process
            </span>
            <h2
              className="text-4xl md:text-5xl font-black mb-5"
              style={{ fontFamily: "'Playfair Display', serif", color: dark ? '#ffffff' : '#1a2744' }}
            >
              Your Path to{' '}
              <span className="bg-clip-text text-transparent"
                style={{ backgroundImage: dark ? 'linear-gradient(135deg, #d4af37, #e8d5a3)' : 'linear-gradient(135deg, #0d9488, #14b8a6)' }}>
                Recovery
              </span>
            </h2>
            <p className="text-lg max-w-xl mx-auto"
              style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#64748b' }}>
              A clear, guided three-step journey from pain to peak function.
            </p>
          </motion.div>

          <div className="relative">
            <div className="hidden lg:block absolute top-16 left-[calc(16.67%+2px)] right-[calc(16.67%+2px)] h-0.5 opacity-20"
              style={{ background: dark ? 'linear-gradient(90deg, #d4af37, #0d9488, #d4af37)' : 'linear-gradient(90deg, #1d6fa4, #0d9488, #1d6fa4)' }} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {steps.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView2 ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative text-center"
                >
                  <div className="relative inline-flex items-center justify-center w-16 h-16 mb-6">
                    <div
                      className="absolute inset-0 rounded-full opacity-20 animate-ping"
                      style={{ background: dark ? 'linear-gradient(135deg, #d4af37, #c9a84c)' : 'linear-gradient(135deg, #1d6fa4, #0d9488)', animationDuration: `${3 + i}s` }}
                    />
                    <div
                      className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                      style={{ background: dark ? 'linear-gradient(135deg, #c9a84c, #d4af37)' : 'linear-gradient(135deg, #1d6fa4, #0d9488)' }}
                    >
                      <span className="font-black text-lg" style={{ color: dark ? '#04080f' : '#ffffff' }}>{s.step}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-xl mb-3" style={{ color: dark ? '#ffffff' : '#1a2744' }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed max-w-xs mx-auto" style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#64748b' }}>{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
