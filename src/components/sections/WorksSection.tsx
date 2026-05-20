import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';

// Reusable Glass Card Component with Velocity Skew
const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const skew = useTransform(smoothVelocity, [-1000, 1000], [2, -2]);
  const y = useTransform(smoothVelocity, [-1000, 1000], [-10, 10]);

  return (
    <motion.div 
      style={{ skewY: skew, y }}
      className={`relative group overflow-hidden rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] transition-all duration-500 hover:bg-white/10 hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

const featuredProjects = [
  { id: 1, title: "Nova Coffee Branding", category: "Brand Identity", img: "https://images.unsplash.com/photo-1557425955-df376b5903c8?q=80&w=1470&auto=format&fit=crop" },
  { id: 2, title: "UrbanX Campaign", category: "Poster Design", img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1470&auto=format&fit=crop" },
  { id: 3, title: "Glow Fitness Identity", category: "Logo Design", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop" },
  { id: 4, title: "Melo Cafe Packaging", category: "Packaging Design", img: "https://images.unsplash.com/photo-1595908129746-5741f543e3eb?q=80&w=1470&auto=format&fit=crop" },
  { id: 5, title: "Vision Studio Social", category: "Social Media Design", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1374&auto=format&fit=crop" },
  { id: 6, title: "Pulse Wear Brand", category: "Brand Identity", img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1470&auto=format&fit=crop" }
];

const categories = ["All", "Brand Identity", "Poster Design", "Packaging Design", "Social Media Design", "Logo Design"];

export function WorksSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    if (sliderRef.current) {
      setWidth(sliderRef.current.scrollWidth - sliderRef.current.offsetWidth);
    }
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? featuredProjects 
    : featuredProjects.filter(p => p.category === activeCategory);

  return (
    <section id="works" className="relative z-10 py-32 w-full overflow-hidden">
      <div className="text-center mb-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-4 py-2 rounded-full bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] mb-8 border border-white/10"
        >
          <span className="text-white/90 text-sm font-medium tracking-wide">💼 Portfolio Showcase</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
        >
          Selected Works
        </motion.h2>
      </div>

      <div className="px-6 md:px-12 mb-8 max-w-7xl mx-auto">
        <p className="text-white/50 font-light">Drag to explore featured projects</p>
      </div>
      
      <motion.div ref={sliderRef} className="cursor-grab active:cursor-grabbing overflow-hidden mb-32 max-w-7xl mx-auto px-6">
        <motion.div 
          drag="x" 
          dragConstraints={{ right: 0, left: -width }}
          whileTap={{ cursor: "grabbing" }}
          className="flex gap-6 w-max"
        >
          {featuredProjects.map((project) => (
            <motion.div 
              key={project.id} 
              className="w-[80vw] md:w-[45vw] lg:w-[35vw] h-[50vh] md:h-[60vh] relative rounded-[24px] overflow-hidden group border border-white/10"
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
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <div className="px-6 max-w-7xl mx-auto border-t border-white/10 pt-20">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-[20px] border ${
                activeCategory === cat 
                  ? 'bg-white/20 border-white/40 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                  : 'bg-[rgba(255,255,255,0.08)] border-[rgba(255,255,255,0.12)] text-white/60 hover:bg-white/10 hover:text-white'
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
                    <h3 className="text-xl font-bold">{project.title}</h3>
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
