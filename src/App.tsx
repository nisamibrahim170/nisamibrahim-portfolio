// src/App.tsx
import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import SmoothScroll from './components/SmoothScroll';
import Hero from './components/Hero';
import PortfolioSection from './components/PortfolioSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import AboutSection from './components/AboutSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';
import { scrollToId } from './lib/scroll';
import type { BookingCategory, BookingPreset } from './types';

export default function App() {
  const [preset, setPreset] = useState<BookingPreset | null>(null);

  const requestBooking = useCallback((category: BookingCategory) => {
    setPreset({ category, token: Date.now() });
    scrollToId('contact');
  }, []);

  const arrangeService = useCallback(() => scrollToId('contact'), []);

  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero onArrange={arrangeService} />
        <PortfolioSection onBookSimilar={requestBooking} />
        <ServicesSection onSelectService={requestBooking} />
        <ProcessSection />
        <AboutSection />
        <BookingSection preset={preset} />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}