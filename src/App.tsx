import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { WorksSection } from './components/sections/WorksSection';
import { ReviewsSection } from './components/sections/ReviewsSection';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { FooterSection } from './components/sections/FooterSection';
import { CustomCursor } from './components/ui/CustomCursor';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    
    return () => {
      lenis.destroy();
    }
  }, []);

  return (
    <div className="w-full bg-black min-h-screen text-white font-sans selection:bg-cyan-500/30">
      <div className="hidden md:block">
        <CustomCursor />
      </div>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <WorksSection />
      <ReviewsSection />
      <AboutSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}

export default App;
