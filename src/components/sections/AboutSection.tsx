import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupTooltip, AvatarImage } from '../ui/avatar-group';

const statsData = [
  { value: "120+", label: "Projects Completed" },
  { value: "50+", label: "Brand Identities" },
  { value: "5", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

const AVATARS = [
  { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop", fallback: "JD", tooltip: "Jane Doe - Lead Designer" },
  { src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop", fallback: "JS", tooltip: "John Smith - Art Director" },
  { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop", fallback: "AW", tooltip: "Alice Wong - UI/UX" },
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop", fallback: "MJ", tooltip: "Mike Johnson - Developer" },
  { src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop", fallback: "SD", tooltip: "Sarah Davis - Branding" },
];

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-32 px-6 max-w-7xl mx-auto border-t border-white/10 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] mb-8 border border-white/10">
            <span className="text-white/90 text-sm font-medium tracking-wide">💡 About Us</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
            We Are <span className="italic font-light text-white/80">Panda Praba</span>
          </h2>
          
          <p className="text-lg text-white/60 font-light mb-8 leading-relaxed">
            A premium branding and creative studio dedicated to crafting cinematic visual identities, immersive posters, and digital experiences that elevate modern brands.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-12 mb-12">
            {statsData.map((stat, index) => (
              <div key={index}>
                <span className="block text-4xl md:text-5xl font-black bg-gradient-to-br from-cyan-400 to-orange-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </span>
                <span className="text-sm font-light text-white/60 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-sm font-light text-white/50 uppercase tracking-widest">Meet The Team</p>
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
          className="relative h-[600px] rounded-[24px] overflow-hidden border border-white/10"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542744094-24638ea0b56c?q=80&w=1470&auto=format&fit=crop')` }}
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          <div className="absolute bottom-10 left-10 right-10">
            <div className="p-8 rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px]">
              <p className="text-xl font-light italic text-white/90 leading-relaxed">
                "Design is not just what it looks like and feels like. Design is how it works."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
