import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { navLinks } from '../../data/constants';

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
      const handleScroll = () => {
        const sections = navLinks.map(link => link.href.substring(1));
        let currentSection = sections[0];
        
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            // Trigger when section comes into upper third of screen
            if (rect.top <= window.innerHeight / 3) {
              currentSection = section;
            }
          }
        }

        // Catch for bottom of the page when the last section isn't tall enough to reach the top
        if ((window.innerHeight + Math.round(window.scrollY)) >= document.body.offsetHeight - 50) {
            currentSection = sections[sections.length - 1];
        }
        
        setActiveSection(currentSection);
      };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-2 py-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 backdrop-blur-[20px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] flex items-center gap-1 transition-colors duration-500"
    >
      {navLinks.map((link) => {
        const isActive = activeSection === link.href.substring(1);
        return (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className={`relative px-5 py-2 text-sm font-medium transition-colors duration-500 rounded-full ${
              isActive ? 'text-white dark:text-black' : 'text-foreground/70 hover:text-foreground'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-black dark:bg-white rounded-full z-0"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{link.name}</span>
          </a>
        );
      })}
    </motion.nav>
  );
}
