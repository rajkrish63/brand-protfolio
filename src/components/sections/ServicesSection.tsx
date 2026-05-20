import React from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';
import { PenTool, Image as ImageIcon, Layout, Box, Smartphone, Palette } from 'lucide-react';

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
      whileHover={{ scale: 1.02 }}
      style={{ skewY: skew, y }}
      className={`relative group overflow-hidden rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] transition-all duration-500 hover:bg-white/10 hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

const servicesData = [
  {
    icon: <PenTool className="size-8 text-cyan-400 mb-4" />,
    title: "Logo Design",
    description: "Modern logo systems for startups and brands.",
    features: ["Minimal logos", "Brand marks", "Typography systems"]
  },
  {
    icon: <ImageIcon className="size-8 text-orange-400 mb-4" />,
    title: "Poster Design",
    description: "Premium cinematic posters for marketing campaigns.",
    features: ["Event posters", "Product campaigns", "Social creatives"]
  },
  {
    icon: <Layout className="size-8 text-cyan-400 mb-4" />,
    title: "Brand Identity",
    description: "Complete visual branding systems for businesses.",
    features: ["Brand guidelines", "Color systems", "Typography"]
  },
  {
    icon: <Smartphone className="size-8 text-orange-400 mb-4" />,
    title: "Social Media",
    description: "High-converting social media designs.",
    features: ["Instagram creatives", "Ad banners", "Story templates"]
  },
  {
    icon: <Box className="size-8 text-cyan-400 mb-4" />,
    title: "Packaging Design",
    description: "Modern packaging and label design systems.",
    features: ["Product packaging", "Label systems", "Print-ready assets"]
  },
  {
    icon: <Palette className="size-8 text-orange-400 mb-4" />,
    title: "UI Visual Design",
    description: "Premium website and app visual concepts.",
    features: ["Landing pages", "Mobile UI", "Design systems"]
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="relative z-10 px-6 py-32 max-w-7xl mx-auto w-full">
      <div className="text-center mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-4 py-2 rounded-full bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] mb-8 border border-white/10"
        >
          <span className="text-white/90 text-sm font-medium tracking-wide">✨ Our Capabilities</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
        >
          Creative Services
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
          >
            <GlassCard className="p-8 h-full flex flex-col">
              {service.icon}
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-white/60 font-light mb-6 flex-grow">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center text-sm text-white/80 font-light">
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
