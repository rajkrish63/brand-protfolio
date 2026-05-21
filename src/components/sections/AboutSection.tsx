import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupTooltip, AvatarImage } from '../ui/avatar-group';
import { statsData, AVATARS } from '../../data/constants';

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-32 px-8 md:px-16 lg:px-24 border-t border-black/10 dark:border-white/10 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-black/5 dark:bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] mb-8 border border-black/10 dark:border-white/10">
            <span className="text-foreground/90 text-sm font-medium tracking-wide">💡 About Us</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-heading font-extrabold mb-6 tracking-tighter leading-tight">
            We Are <span className="italic font-light text-foreground/80">Panda Praba</span>
          </h2>
          
          <p className="text-lg text-foreground/60 font-light mb-8 leading-relaxed">
            A premium branding and creative studio dedicated to crafting cinematic visual identities, immersive posters, and digital experiences that elevate modern brands.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-12 mb-12">
            {statsData.map((stat, index) => (
              <div key={index}>
                <span className="block text-4xl md:text-5xl font-heading font-extrabold bg-gradient-to-br from-cyan-400 to-orange-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </span>
                <span className="text-sm font-light text-foreground/60 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-sm font-light text-foreground/50 uppercase tracking-widest">Meet The Team</p>
            <div className="flex justify-start">
              <AvatarGroup>
                {AVATARS.map((avatar, index) => (
                  <Avatar key={index}>
                    <AvatarImage src={avatar.src} />
                    <AvatarFallback>{avatar.fallback}</AvatarFallback>
                    <AvatarGroupTooltip>{avatar.tooltip}</AvatarGroupTooltip>
                  </Avatar>
                ))}
              </AvatarGroup>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[600px] rounded-[24px] overflow-hidden border border-black/10 dark:border-white/10"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542744094-24638ea0b56c?q=80&w=1470&auto=format&fit=crop')` }}
          />
          <div className="absolute inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-[2px] transition-colors duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 dark:from-black/80 via-transparent to-transparent transition-colors duration-500" />
          
          <div className="absolute bottom-10 left-10 right-10">
            <div className="p-8 rounded-[24px] border border-black/10 dark:border-white/10 bg-white/20 dark:bg-black/20 backdrop-blur-[20px] transition-all duration-500">
              <p className="text-xl font-light italic text-white leading-relaxed">
                "Design is not just what it looks like and feels like. Design is how it works."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
