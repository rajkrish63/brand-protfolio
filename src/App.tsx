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
import { ThemeToggle } from './components/ui/ThemeToggle';

function App() {
  useEffect(() => {
    // Initialize theme
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    
    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    }
  }, []);

  return (
    <div className="w-full bg-background text-foreground min-h-screen font-sans selection:bg-cyan-500/30 transition-colors duration-500">
      <div className="hidden md:block">
        <CustomCursor />
      </div>
      <ThemeToggle />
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
