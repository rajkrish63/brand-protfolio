import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoverType, setHoverType] = useState<'none' | 'link' | 'project' | 'input'>('none');

  useEffect(() => {
    document.documentElement.classList.add('custom-cursor-active');

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.closest('[data-cursor="project"]')) {
        setHoverType('project');
      } else if (
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setHoverType('link');
      } else if (
        target.tagName.toLowerCase() === 'input' ||
        target.tagName.toLowerCase() === 'textarea' ||
        target.closest('input') ||
        target.closest('textarea')
      ) {
        setHoverType('input');
      } else {
        setHoverType('none');
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[100] flex items-center justify-center"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: hoverType !== 'none' ? (hoverType === 'project' ? 4 : 2) : 1,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25, mass: 0.5 }}
      >
        <div 
          className={`rounded-full transition-all duration-300 flex items-center justify-center ${
            hoverType === 'none' ? "w-3 h-3 bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.6)]" : 
            hoverType === 'project' ? "w-10 h-10 bg-cyan-500 opacity-20 mix-blend-difference" :
            hoverType === 'input' ? "w-1 h-6 bg-cyan-500 opacity-50" :
            "w-8 h-8 bg-cyan-500 opacity-20 mix-blend-difference"
          }`} 
        >
          <AnimatePresence>
            {hoverType === 'project' && (
              <motion.span 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="text-[3px] font-bold text-cyan-500 dark:text-cyan-400 uppercase tracking-tighter whitespace-nowrap"
              >
                View Project
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}
