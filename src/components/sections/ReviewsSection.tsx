import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className={`relative group overflow-hidden rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] transition-all duration-500 hover:bg-white/10 hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] ${className}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10">{children}</div>
  </motion.div>
);

const reviewsData = [
  {
    name: "Alex Sterling",
    role: "CEO, Nova Coffee",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop",
    content: "Panda Praba completely transformed our brand identity. Their attention to detail and cinematic approach to design gave us a premium feel that instantly elevated our market presence.",
    rating: 5,
  },
  {
    name: "Sarah Jenkins",
    role: "CMO, UrbanX",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
    content: "The poster campaign they designed for us was nothing short of spectacular. They perfectly captured the gritty, modern aesthetic we were aiming for.",
    rating: 5,
  },
  {
    name: "Michael Chang",
    role: "Founder, Glow Fitness",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop",
    content: "Working with this studio was a breeze. They delivered a logo and UI system that feels fluid, modern, and absolutely stunning across all platforms.",
    rating: 5,
  }
];

export function ReviewsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (sliderRef.current) {
      setWidth(sliderRef.current.scrollWidth - sliderRef.current.offsetWidth);
    }
  }, []);

  return (
    <section id="reviews" className="relative z-10 py-32 border-t border-white/10 w-full overflow-hidden">
      <div className="text-center mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-4 py-2 rounded-full bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] mb-8 border border-white/10"
        >
          <span className="text-white/90 text-sm font-medium tracking-wide">⭐ Client Feedback</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
        >
          What Our Clients Say
        </motion.h2>
      </div>

      <div className="px-6 md:px-12 mb-8 max-w-7xl mx-auto text-center">
        <p className="text-white/50 font-light">Drag to read testimonials</p>
      </div>

      <motion.div ref={sliderRef} className="cursor-grab active:cursor-grabbing overflow-hidden mb-8 max-w-7xl mx-auto px-6">
        <motion.div 
          drag="x" 
          dragConstraints={{ right: 0, left: -width }}
          whileTap={{ cursor: "grabbing" }}
          className="flex gap-6 w-max"
        >
          {reviewsData.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="w-[85vw] md:w-[45vw] lg:w-[30vw]"
            >
              <GlassCard className="p-8 h-full flex flex-col justify-between whitespace-normal">
                <div>
                  <Quote className="size-10 text-white/20 mb-6" />
                  <p className="text-white/80 font-light leading-relaxed mb-6 italic">"{review.content}"</p>
                  <div className="flex gap-1 mb-8">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="w-12 h-12 rounded-full border border-white/20 object-cover"
                  />
                  <div>
                    <h4 className="text-white font-bold">{review.name}</h4>
                    <p className="text-cyan-400 text-xs font-medium uppercase tracking-wider">{review.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
