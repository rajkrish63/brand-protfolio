import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { reviewsData } from '../../data/constants';

export function ReviewsSection() {
  return (
    <section id="reviews" className="relative z-10 py-32 border-t border-black/10 dark:border-white/10 w-full overflow-hidden">
      <div className="text-center mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-4 py-2 rounded-full bg-black/5 dark:bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] mb-8 border border-black/10 dark:border-white/10"
        >
          <span className="text-foreground/90 text-sm font-medium tracking-wide">⭐ Client Feedback</span>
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

      <div className="px-8 md:px-16 lg:px-24 mb-8 text-center">
        <p className="text-foreground/50 font-light">Scroll horizontally to read testimonials</p>
      </div>

      <div className="overflow-x-auto overflow-y-hidden snap-x snap-mandatory mb-8 w-full px-8 md:px-16 lg:px-24 pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="flex gap-6 w-max">
          {reviewsData.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="snap-center shrink-0 w-[85vw] md:w-[45vw] lg:w-[30vw]"
            >
              <GlassCard className="p-8 h-full flex flex-col justify-between whitespace-normal">
                <div>
                  <Quote className="size-10 text-foreground/20 mb-6" />
                  <p className="text-foreground/80 font-light leading-relaxed mb-6 italic">"{review.content}"</p>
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
                    className="w-12 h-12 rounded-full border border-black/20 dark:border-white/20 object-cover"
                  />
                  <div>
                    <h4 className="text-foreground font-bold">{review.name}</h4>
                    <p className="text-cyan-400 text-xs font-medium uppercase tracking-wider">{review.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
