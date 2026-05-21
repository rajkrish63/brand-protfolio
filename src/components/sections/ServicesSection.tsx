import { motion } from 'framer-motion';
import { GlassCard } from '../ui/GlassCard';
import { servicesData } from '../../data/constants';

export function ServicesSection() {
  return (
    <section id="services" className="relative z-10 px-8 md:px-16 lg:px-24 py-20 w-full">
      <div className="text-center mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-4 py-2 rounded-full bg-black/5 dark:bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] mb-8 border border-black/10 dark:border-white/10"
        >
          <span className="text-foreground/90 text-sm font-medium tracking-wide">✨ Our Capabilities</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-heading font-extrabold mb-6 tracking-tighter"
        >
          Creative Services
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {servicesData.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
          >
            <GlassCard className="p-5 h-full flex flex-col">
              {service.icon}
              <h3 className="text-2xl font-heading font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-foreground/60 font-light mb-6 flex-grow">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center text-sm text-foreground/80 font-light">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
