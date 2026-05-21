import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { GlassCard } from '../ui/GlassCard';
import { featuredProjects, categories } from '../../data/constants';

export function WorksSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const { scrollXProgress: scrollProgress } = useScroll({
    container: scrollRef
  });
  
  const widthPercentage = useTransform(scrollProgress, [0, 1], ["0%", "100%"]);

  const filteredProjects = activeCategory === "All" 
    ? featuredProjects 
    : featuredProjects.filter(p => p.category === activeCategory);

  return (
    <section id="works" className="relative z-10 py-32 w-full overflow-hidden">
      <div className="text-center mb-20 px-8 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-4 py-2 rounded-full bg-black/5 dark:bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] mb-8 border border-black/10 dark:border-white/10"
        >
          <span className="text-foreground/90 text-sm font-medium tracking-wide">💼 Portfolio Showcase</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-heading font-extrabold mb-6 tracking-tighter"
        >
          Selected Works
        </motion.h2>
      </div>

      <div className="px-8 md:px-16 lg:px-24 mb-8 flex items-center justify-between">
        <p className="text-foreground/50 font-light">Scroll horizontally to explore featured projects</p>
        <div className="hidden md:flex items-center gap-4">
          <div className="w-32 h-1 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-cyan-500"
              style={{ width: widthPercentage }}
            />
          </div>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="overflow-x-auto overflow-y-hidden snap-x snap-mandatory w-full px-8 md:px-16 lg:px-24 pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        <div className="flex gap-6 w-max">
          {featuredProjects.map((project) => (
            <motion.div 
              key={project.id} 
              data-cursor="project"
              className="snap-center shrink-0 w-[80vw] md:w-[45vw] lg:w-[35vw] h-[50vh] md:h-[60vh] relative rounded-[24px] overflow-hidden group border border-black/10 dark:border-white/10"
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <motion.div
                className="absolute inset-0 bg-cover bg-center origin-center"
                style={{ backgroundImage: `url(${project.img})` }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white mb-3 border border-white/30 font-medium">
                  {project.category}
                </div>
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="px-8 md:px-16 lg:px-24 border-t border-black/10 dark:border-white/10 pt-20">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-500 backdrop-blur-[20px] border ${
                activeCategory === cat 
                  ? 'bg-black/10 dark:bg-white/20 border-black/20 dark:border-white/40 text-foreground shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                  : 'bg-black/5 dark:bg-[rgba(255,255,255,0.08)] border-black/10 dark:border-[rgba(255,255,255,0.12)] text-foreground/60 hover:bg-black/10 dark:hover:bg-white/10 hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={`grid-${project.id}`}
              >
                <GlassCard className="p-4 group h-full">
                  <div className="relative h-64 rounded-xl overflow-hidden mb-4">
                    <motion.div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${project.img})` }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <div className="px-2 pb-2">
                    <p className="text-cyan-400 text-xs font-medium uppercase tracking-wider mb-1">{project.category}</p>
                    <h3 className="text-xl font-heading font-bold">{project.title}</h3>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
