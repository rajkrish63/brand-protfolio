import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  whileHover?: any;
}

export const GlassCard = ({ children, className = "", whileHover = { scale: 1.02 } }: GlassCardProps) => {
  return (
    <motion.div 
      whileHover={whileHover}
      className={`relative group overflow-hidden rounded-[24px] border border-black/10 dark:border-white/10 bg-black/5 dark:bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] transition-all duration-500 hover:bg-black/10 dark:hover:bg-white/10 hover:border-cyan-500/30 dark:hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-black/10 dark:from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
