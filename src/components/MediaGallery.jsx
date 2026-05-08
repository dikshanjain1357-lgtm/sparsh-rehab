import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaPlay, FaTimes, FaExpand } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

// Real physiotherapy/rehabilitation Unsplash photos
const photos = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    alt: 'Physiotherapist treating patient',
    label: 'Manual Therapy',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    alt: 'Rehabilitation exercise session',
    label: 'Sports Rehab',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80',
    alt: 'Clinical physiotherapy session',
    label: 'Clinical Therapy',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    alt: 'Electrotherapy treatment',
    label: 'Electrotherapy',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=800&q=80',
    alt: 'Professional physio treatment',
    label: 'Laser Therapy',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1666214280577-5ac4e5cfb4a1?auto=format&fit=crop&w=800&q=80',
    alt: 'Patient recovery session',
    label: 'Recovery',
  },
];

const featuredVideos = [
  {
    id: 'tccoagXjnIc',
    title: 'Electrotherapy Treatment Session',
    desc: 'Watch how electrical stimulation therapy delivers pain relief — patient relaxed and comfortable throughout.',
    tag: 'Electrotherapy Demo',
  },
  {
    id: 'llY0cKQTkh0',
    title: 'TENS Therapy in Action',
    desc: 'TENS treatment for nerve pain — a patient-friendly, non-invasive approach to effective pain management.',
    tag: 'TENS Therapy',
  },
];

function VideoCard({ video, dark }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="rounded-3xl overflow-hidden relative"
      style={dark
        ? { background: '#0d1628', border: '1px solid rgba(212,175,55,0.15)', boxShadow: '0 8px 40px rgba(0,0,0,0.50)' }
        : { background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
      {/* Video area */}
      <div className="relative aspect-video bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            allow="autoplay; encrypted-media; fullscreen"
            className="absolute inset-0 w-full h-full"
            style={{ border: 'none' }}
            title={video.title}
          />
        ) : (
          <>
            <img
              src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
              alt={video.title}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.onError = null; e.target.src = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`; }}
            />
            {/* Dark overlay on thumbnail */}
            <div className="absolute inset-0 bg-black/40" />
            {/* Play button */}
            <button
              onClick={() => setPlaying(true)}
              className="absolute inset-0 flex items-center justify-center group"
            >
              <div className="w-18 h-18 flex items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110"
                style={{
                  width: 72, height: 72,
                  background: 'linear-gradient(135deg, #c9a84c, #d4af37)',
                  boxShadow: '0 0 0 8px rgba(212,175,55,0.25)',
                }}>
                <FaPlay className="text-[#04080f] text-xl ml-1" />
              </div>
            </button>
            {/* Tag badge */}
            <span className="absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(212,175,55,0.90)', color: '#04080f' }}>
              {video.tag}
            </span>
          </>
        )}
      </div>
      {/* Info */}
      <div className="p-5">
        <h4 className="font-bold text-base mb-1.5"
          style={{ color: dark ? '#ffffff' : '#1a2744' }}>{video.title}</h4>
        <p className="text-sm leading-relaxed"
          style={{ color: dark ? 'rgba(255,255,255,0.50)' : '#64748b' }}>{video.desc}</p>
      </div>
    </div>
  );
}

function PhotoModal({ photo, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(4,8,15,0.92)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        className="relative max-w-4xl w-full rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={photo.src.replace('w=800', 'w=1400')} alt={photo.alt} className="w-full object-cover" />
        <button onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.60)' }}>
          <FaTimes className="text-white" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 px-6 py-4"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.80), transparent)' }}>
          <span className="text-white font-semibold">{photo.label}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function MediaGallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { dark } = useTheme();
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  return (
    <section
      id="gallery"
      ref={ref}
      className="py-24 transition-colors duration-500"
      style={{ background: dark ? '#04080f' : '#f8f9fb' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest mb-4"
            style={{ background: dark ? 'rgba(212,175,55,0.12)' : 'rgba(29,111,164,0.08)', color: dark ? '#d4af37' : '#1d6fa4' }}>
            Healing in Motion
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-5"
            style={{ fontFamily: "'Playfair Display', serif", color: dark ? '#ffffff' : '#1a2744' }}>
            See Our Treatments{' '}
            <span className="bg-clip-text text-transparent"
              style={{ backgroundImage: dark ? 'linear-gradient(135deg, #d4af37, #e8d5a3)' : 'linear-gradient(135deg, #1d6fa4, #0ea5e9)' }}>
              in Action
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto"
            style={{ color: dark ? 'rgba(255,255,255,0.50)' : '#64748b' }}>
            Real treatments, real patients, real results — delivered by our certified specialists with state-of-the-art equipment.
          </p>
        </motion.div>

        {/* ── Treatment Videos ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {featuredVideos.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <VideoCard video={video} dark={dark} />
            </motion.div>
          ))}
        </div>

        {/* ── Divider ── */}
        <div className="flex items-center gap-4 mb-14">
          <div className="flex-1 h-px" style={{ background: dark ? 'rgba(212,175,55,0.12)' : '#e2e8f0' }} />
          <span className="text-xs font-bold uppercase tracking-widest px-3"
            style={{ color: dark ? 'rgba(212,175,55,0.60)' : '#94a3b8' }}>
            Treatment Gallery
          </span>
          <div className="flex-1 h-px" style={{ background: dark ? 'rgba(212,175,55,0.12)' : '#e2e8f0' }} />
        </div>

        {/* ── Photo grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              onClick={() => setLightboxPhoto(photo)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: i === 0 || i === 3 ? '4/3' : '1/1' }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
                style={{ transition: 'transform 0.5s ease' }}
                onError={(e) => { e.target.onError = null; e.target.style.background = '#1a2744'; }}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center"
                style={{ background: 'rgba(4,8,15,0.55)' }}>
                <FaExpand className="text-white text-2xl mb-2" />
                <span className="text-white text-xs font-semibold tracking-wide">{photo.label}</span>
              </div>
              {/* Label badge */}
              <div className="absolute bottom-0 left-0 right-0 px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                style={{ background: 'linear-gradient(to top, rgba(4,8,15,0.85), transparent)' }}>
                <span className="text-white text-xs font-semibold">{photo.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Bottom CTA strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-14 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          style={dark
            ? { background: 'linear-gradient(135deg, #0d1628, #1a2744)', border: '1px solid rgba(212,175,55,0.15)' }
            : { background: 'linear-gradient(135deg, #1d6fa4, #0d9488)', boxShadow: '0 8px 40px rgba(29,111,164,0.25)' }}>
          <div>
            <h3 className="font-black text-2xl text-white mb-1"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Ready to experience the difference?
            </h3>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Book a free 30-minute consultation with our senior physiotherapist.
            </p>
          </div>
          <a href="#appointment"
            onClick={(e) => { e.preventDefault(); document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="flex-shrink-0 font-bold px-8 py-4 rounded-full cursor-pointer transition-all duration-300 hover:scale-105 text-sm"
            style={{
              background: dark ? 'linear-gradient(135deg, #c9a84c, #d4af37)' : '#ffffff',
              color: dark ? '#04080f' : '#1d6fa4',
              boxShadow: dark ? '0 4px 20px rgba(212,175,55,.30)' : '0 4px 20px rgba(0,0,0,0.15)',
            }}>
            Book Free Consultation →
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      {lightboxPhoto && (
        <PhotoModal photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
      )}
    </section>
  );
}
