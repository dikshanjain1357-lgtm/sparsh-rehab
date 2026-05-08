import { Link } from 'react-scroll';
import { FaPlus, FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';

const quickLinks = [
  { label: 'Home', to: 'hero' }, { label: 'Services', to: 'services' },
  { label: 'About Us', to: 'whyus' }, { label: 'Testimonials', to: 'testimonials' },
  { label: 'Contact', to: 'contact' },
];

const treatments = ['Laser Therapy', 'Shockwave Therapy', 'Dry Needling', 'Electrotherapy', 'Manual Therapy', 'Sports Rehabilitation'];

export default function Footer() {
  return (
    <footer style={{ background: '#04080f' }} className="text-white">
      {/* CTA Banner */}
      <div style={{ background: 'linear-gradient(135deg, #0d1628, #1a2744)', borderBottom: '1px solid rgba(212,175,55,0.12)' }}>
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3
              className="font-black text-2xl md:text-3xl"
              style={{ fontFamily: "'Playfair Display', serif", color: '#ffffff' }}
            >
              Ready to Start{' '}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #d4af37, #e8d5a3)' }}>
                Healing?
              </span>
            </h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.55)' }}>Book your free consultation today — no obligation.</p>
          </div>
          <Link
            to="appointment"
            smooth duration={700} offset={-80}
            className="flex-shrink-0 font-bold px-8 py-4 rounded-full cursor-pointer transition-all duration-300 hover:scale-105 text-sm"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #d4af37)', color: '#04080f', boxShadow: '0 4px 24px rgba(212,175,55,.35)' }}
          >
            Book Free Consultation →
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #d4af37, #c9a84c)', boxShadow: '0 0 16px rgba(212,175,55,.30)' }}>
                <FaPlus className="text-[#04080f] text-lg" />
              </div>
              <div>
                <div className="font-bold text-lg leading-none text-white">Sparsh</div>
                <div className="text-xs font-medium tracking-widest uppercase" style={{ color: '#d4af37' }}>Rehabilitation Centre</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Advanced rehabilitation using evidence-based techniques and cutting-edge technology to restore your movement and quality of life.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: FaFacebook, href: '#', hover: '#3b82f6' },
                { Icon: FaInstagram, href: '#', hover: '#ec4899' },
                { Icon: FaYoutube, href: '#', hover: '#ef4444' },
                { Icon: FaWhatsapp, href: 'https://wa.me/919999999999', hover: '#22c55e' },
              ].map(({ Icon, href, hover }) => (
                <a key={hover} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = hover}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                >
                  <Icon className="text-white text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-5 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} smooth duration={600} offset={-80}
                    className="text-sm cursor-pointer transition-colors duration-200 hover:text-[#d4af37]"
                    style={{ color: 'rgba(255,255,255,0.45)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-5 text-white">Treatments</h4>
            <ul className="space-y-3">
              {treatments.map((t) => (
                <li key={t}>
                  <span className="text-sm cursor-pointer transition-colors duration-200 hover:text-[#d4af37]"
                    style={{ color: 'rgba(255,255,255,0.45)' }}>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-5 text-white">Contact Us</h4>
            <div className="space-y-3 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
              <p>12, Healing Plaza, Medical Colony,<br />Near City Hospital, Mumbai — 400001</p>
              <a href="tel:+919999999999" className="block hover:text-[#d4af37] transition-colors">+91 99999 99999</a>
              <a href="mailto:info@sparshrehab.in" className="block hover:text-[#d4af37] transition-colors">info@sparshrehab.in</a>
              <p>Mon–Sat: 8 AM – 8 PM<br />Sun: 9 AM – 2 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderColor: 'rgba(212,175,55,0.10)', color: 'rgba(255,255,255,0.25)' }}>
          <span>© {new Date().getFullYear()} Sparsh Rehabilitation Centre. All rights reserved.</span>
          <div className="flex gap-6">
            <span className="hover:text-white/60 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50 transition-all duration-300 hover:scale-110">
        <FaWhatsapp className="text-white text-2xl" />
      </a>
    </footer>
  );
}
