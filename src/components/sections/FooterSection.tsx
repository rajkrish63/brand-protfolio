
import { Globe, Hash, Video, Users, MessageCircle, Share2 } from 'lucide-react';

const socialLinks = [
  { icon: <Globe className="size-4" />, link: '#' },
  { icon: <Hash className="size-4" />, link: '#' },
  { icon: <Video className="size-4" />, link: '#' },
  { icon: <Users className="size-4" />, link: '#' },
  { icon: <MessageCircle className="size-4" />, link: '#' },
  { icon: <Share2 className="size-4" />, link: '#' },
];

export function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full overflow-hidden">

      {/* Actual Footer */}
      <div className="w-full bg-[#030303] py-10 px-6 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <h3 className="text-2xl font-black italic tracking-tighter">Panda Praba</h3>
            <p className="text-white/40 text-sm font-light max-w-xs text-center md:text-left">
              Premium creative branding studio crafting digital experiences.
            </p>
          </div>
          
          <div className="flex gap-3">
            {socialLinks.map((item, i) => (
              <a
                key={i}
                href={item.link}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-white/5 transition-all"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 font-light">
          <p>© {year} Panda Praba. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
