import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FaCheckCircle, FaCalendarAlt, FaUser, FaPhone, FaEnvelope, FaCommentDots } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

const services = [
  'Laser Therapy', 'Shockwave Therapy (ESWT)', 'Dry Needling',
  'Electrotherapy (TENS/IFT)', 'Manual Therapy', 'Sports Rehabilitation',
  'General Physiotherapy', 'Not Sure — Need Assessment',
];

export default function AppointmentForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);
  const { dark } = useTheme();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Appointment:', data);
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); reset(); }, 5000);
  };

  const inputStyle = dark ? {
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.10)',
    color: '#ffffff',
  } : {
    background: '#ffffff',
    border: '1px solid #e2e8f0',
    color: '#1a2744',
  };

  const focusRing = dark ? 'focus:border-[#d4af37] focus:bg-white/10' : 'focus:border-[#1d6fa4] focus:bg-white';

  return (
    <section
      id="appointment"
      ref={ref}
      className="py-24 overflow-hidden transition-colors duration-500"
      style={{
        background: dark
          ? 'linear-gradient(135deg, #04080f, #080d1c, #0d1628)'
          : 'linear-gradient(135deg, #f0f4f8, #ffffff, #f0f4f8)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span
              className="inline-block text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest mb-6"
              style={{ background: dark ? 'rgba(212,175,55,0.12)' : 'rgba(212,175,55,0.10)', color: '#d4af37' }}
            >
              Book Appointment
            </span>
            <h2
              className="text-4xl md:text-5xl font-black mb-6 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", color: dark ? '#ffffff' : '#1a2744' }}
            >
              Start Your
              <span className="block bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #d4af37, #e8d5a3)' }}>
                Recovery Today
              </span>
            </h2>
            <p className="text-base leading-relaxed mb-8"
              style={{ color: dark ? 'rgba(255,255,255,0.60)' : '#64748b' }}>
              Book a free initial consultation with our specialist physiotherapists. We'll assess your condition and design a personalised treatment plan.
            </p>

            <div className="space-y-4">
              {[
                'Free 30-minute initial consultation',
                'Comprehensive biomechanical assessment',
                'Customised treatment plan creation',
                'Flexible morning, evening & weekend slots',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <FaCheckCircle className="flex-shrink-0" style={{ color: '#d4af37' }} />
                  <span className="text-sm" style={{ color: dark ? 'rgba(255,255,255,0.70)' : '#475569' }}>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 inline-block rounded-2xl p-5"
              style={dark ? { background: 'rgba(212,175,55,0.07)', border: '1px solid rgba(212,175,55,0.20)' }
                : { background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: dark ? 'rgba(255,255,255,0.40)' : '#94a3b8' }}>
                Or call us directly
              </div>
              <a href="tel:+919999999999" className="font-bold text-xl hover:opacity-80 transition-opacity" style={{ color: '#d4af37' }}>
                +91 99999 99999
              </a>
              <div className="text-xs mt-1" style={{ color: dark ? 'rgba(255,255,255,0.35)' : '#94a3b8' }}>Mon–Sat, 8 AM – 8 PM</div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl p-12 text-center"
                style={dark ? { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.15)' }
                  : { background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#d4af37] to-[#c9a84c] flex items-center justify-center mx-auto mb-6">
                  <FaCheckCircle className="text-[#04080f] text-3xl" />
                </div>
                <h3 className="font-bold text-2xl mb-3" style={{ color: dark ? '#ffffff' : '#1a2744' }}>Appointment Requested!</h3>
                <p className="text-sm leading-relaxed" style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#64748b' }}>
                  Thank you! Our team will call you within 2 hours to confirm your appointment slot.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="rounded-3xl p-8 space-y-5"
                style={dark ? { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,175,55,0.12)', backdropFilter: 'blur(16px)' }
                  : { background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}
              >
                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name *', name: 'name', icon: FaUser, placeholder: 'Your full name', rules: { required: 'Name is required' } },
                    { label: 'Phone Number *', name: 'phone', icon: FaPhone, placeholder: '10-digit mobile', rules: { required: 'Phone is required', pattern: { value: /^[6-9]\d{9}$/, message: 'Enter valid 10-digit number' } } },
                  ].map(({ label, name, icon: Icon, placeholder, rules }) => (
                    <div key={name}>
                      <label className="text-xs uppercase tracking-wide mb-1.5 block font-semibold"
                        style={{ color: dark ? 'rgba(255,255,255,0.50)' : '#94a3b8' }}>{label}</label>
                      <div className="relative">
                        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm" style={{ color: dark ? 'rgba(255,255,255,0.25)' : '#cbd5e1' }} />
                        <input
                          {...register(name, rules)}
                          placeholder={placeholder}
                          className={`w-full rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-all ${focusRing}`}
                          style={{ ...inputStyle, '::placeholder': { color: dark ? 'rgba(255,255,255,0.25)' : '#94a3b8' } }}
                        />
                      </div>
                      {errors[name] && <p className="text-red-400 text-xs mt-1">{errors[name].message}</p>}
                    </div>
                  ))}
                </div>

                {/* Email */}
                <div>
                  <label className="text-xs uppercase tracking-wide mb-1.5 block font-semibold"
                    style={{ color: dark ? 'rgba(255,255,255,0.50)' : '#94a3b8' }}>Email Address</label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm" style={{ color: dark ? 'rgba(255,255,255,0.25)' : '#cbd5e1' }} />
                    <input
                      {...register('email', { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })}
                      placeholder="your@email.com"
                      className={`w-full rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-all ${focusRing}`}
                      style={inputStyle}
                    />
                  </div>
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>

                {/* Service + Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-wide mb-1.5 block font-semibold"
                      style={{ color: dark ? 'rgba(255,255,255,0.50)' : '#94a3b8' }}>Treatment *</label>
                    <select
                      {...register('service', { required: 'Please select a treatment' })}
                      className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-all appearance-none ${focusRing}`}
                      style={{ ...inputStyle, colorScheme: dark ? 'dark' : 'light' }}
                    >
                      <option value="" style={{ background: dark ? '#0d1628' : '#ffffff' }}>Select treatment…</option>
                      {services.map((s) => (
                        <option key={s} value={s} style={{ background: dark ? '#0d1628' : '#ffffff' }}>{s}</option>
                      ))}
                    </select>
                    {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wide mb-1.5 block font-semibold"
                      style={{ color: dark ? 'rgba(255,255,255,0.50)' : '#94a3b8' }}>Preferred Date</label>
                    <div className="relative">
                      <FaCalendarAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm" style={{ color: dark ? 'rgba(255,255,255,0.25)' : '#cbd5e1' }} />
                      <input
                        type="date"
                        {...register('date')}
                        min={new Date().toISOString().split('T')[0]}
                        className={`w-full rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-all ${focusRing}`}
                        style={{ ...inputStyle, colorScheme: dark ? 'dark' : 'light' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs uppercase tracking-wide mb-1.5 block font-semibold"
                    style={{ color: dark ? 'rgba(255,255,255,0.50)' : '#94a3b8' }}>Tell Us About Your Condition</label>
                  <div className="relative">
                    <FaCommentDots className="absolute left-3.5 top-3.5 text-sm" style={{ color: dark ? 'rgba(255,255,255,0.25)' : '#cbd5e1' }} />
                    <textarea
                      {...register('message')}
                      rows={3}
                      placeholder="Describe your symptoms, duration of pain, any previous treatments…"
                      className={`w-full rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-all resize-none ${focusRing}`}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
                  style={{ background: 'linear-gradient(135deg, #c9a84c, #d4af37)', color: '#04080f', boxShadow: '0 6px 24px rgba(212,175,55,.35)' }}
                >
                  Request Free Consultation →
                </button>
                <p className="text-xs text-center" style={{ color: dark ? 'rgba(255,255,255,0.25)' : '#94a3b8' }}>
                  We'll call within 2 hours to confirm. No spam — ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
