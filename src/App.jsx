import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import MediaGallery from './components/MediaGallery';
import Testimonials from './components/Testimonials';
import AppointmentForm from './components/AppointmentForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SplashAd from './components/SplashAd';
import PromoPopup from './components/PromoPopup';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showPopup, setShowPopup] = useState(false);

  const handleSplashClose = () => {
    setShowSplash(false);
    setTimeout(() => setShowPopup(true), 700);
  };

  return (
    <ThemeProvider>
      <div className="w-full min-h-screen">
        <AnimatePresence>
          {showSplash && <SplashAd onClose={handleSplashClose} />}
        </AnimatePresence>

        <AnimatePresence>
          {showPopup && <PromoPopup onClose={() => setShowPopup(false)} />}
        </AnimatePresence>

        <Navbar />
        <Hero />
        <Stats />
        <Services />
        <WhyUs />
        <MediaGallery />
        <Testimonials />
        <AppointmentForm />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
}
