import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTheme } from '../ThemeContext';

const stats = [
  { value: 5000, suffix: '+', label: 'Patients Treated',     icon: '🏥', colorDark: '#14b8a6', colorLight: '#0d9488' },
  { value: 15,   suffix: '+', label: 'Years Experience',     icon: '🏆', colorDark: '#d4af37', colorLight: '#c9a84c' },
  { value: 10,   suffix: '+', label: 'Treatments Available', icon: '⚡', colorDark: '#a78bfa', colorLight: '#7c3aed' },
  { value: 98,   suffix: '%', label: 'Patient Satisfaction', icon: '⭐', colorDark: '#34d399', colorLight: '#059669' },
];

function Counter({ value, suffix, inView }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(value / (1800 / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { dark } = useTheme();

  return (
    <section
      id="stats"
      ref={ref}
      className="relative py-20 overflow-hidden transition-colors duration-500"
      style={{
        background: dark
          ? 'linear-gradient(135deg, #04080f 0%, #080d1c 50%, #0d1628 100%)'
          : '#f8f9fb',
      }}
    >
      {/* Decorative background */}
      {dark ? (
        <>
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
          <div className="absolute -top-10 -left-10 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, #d4af37, transparent)', filter: 'blur(80px)', opacity: 0.07 }} />
          <div className="absolute -bottom-10 -right-10 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, #0d9488, transparent)', filter: 'blur(80px)', opacity: 0.08 }} />
        </>
      ) : (
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'radial-gradient(circle, #1d6fa4 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const color = dark ? stat.colorDark : stat.colorLight;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.13 }}
                className="relative text-center rounded-2xl p-6 overflow-hidden transition-all duration-500"
                style={dark ? {
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid ${color}25`,
                  backdropFilter: 'blur(10px)',
                } : {
                  background: '#ffffff',
                  border: `1px solid ${color}22`,
                  boxShadow: `0 4px 24px rgba(0,0,0,0.06), 0 1px 4px ${color}18`,
                }}
              >
                <div className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${color}12, transparent 70%)` }} />
                <div className="relative z-10">
                  <div className="text-3xl mb-3">{stat.icon}</div>
                  <div
                    className="text-4xl md:text-5xl font-black mb-2 tabular-nums"
                    style={{ color, textShadow: dark ? `0 0 20px ${color}66` : 'none' }}
                  >
                    <Counter value={stat.value} suffix={stat.suffix} inView={inView} />
                  </div>
                  <div
                    className="text-xs font-semibold tracking-wide uppercase"
                    style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#64748b' }}
                  >
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
