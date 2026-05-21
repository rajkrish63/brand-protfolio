import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, PhoneCall, MessageCircle } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { CONTACT_SERVICES as SERVICES, WHATSAPP_NUMBER as whatsappNumber } from '../../data/constants';

export function ContactSection() {
  const [name, setName] = useState("");
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I'm ${name}.\n\I'm interested in: ${selectedService}.\n\nDetails: ${description}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="relative z-10 px-8 md:px-16 lg:px-24 py-32 border-t border-black/10 dark:border-white/10 w-full">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-4 py-2 rounded-full bg-black/5 dark:bg-[rgba(255,255,255,0.08)] backdrop-blur-[20px] mb-8 border border-black/10 dark:border-white/10"
        >
          <span className="text-foreground/90 text-sm font-medium tracking-wide">📞 Get In Touch</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-heading font-extrabold mb-6 tracking-tighter"
        >
          Let's Work Together
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 w-full mx-auto">
        
        {/* Contact Info & WhatsApp */}
        <motion.div 
          className="lg:col-span-2 flex flex-col gap-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard whileHover={{}} className="p-8 h-full flex flex-col justify-center text-center items-center gap-6">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30 mb-2">
              <MessageCircle className="size-10 text-green-400" />
            </div>
            
            <div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Chat on WhatsApp</h3>
              <p className="text-foreground/60 font-light mb-6">
                Need immediate assistance? We're just a message or call away.
              </p>
            </div>

            <div className="flex flex-col w-full gap-3">
              <a 
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 rounded-xl bg-green-600 hover:bg-green-500 text-white font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-900/50"
              >
                <MessageCircle className="size-5" /> Message Us
              </a>
              <a 
                href={`tel:+${whatsappNumber}`}
                className="w-full py-4 rounded-xl bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 border border-black/20 dark:border-white/20 text-foreground font-semibold transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall className="size-5" /> Call 7397614717
              </a>
            </div>
          </GlassCard>
        </motion.div>

        {/* Project Form */}
        <motion.div 
          className="lg:col-span-3"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard whileHover={{}} className="p-8 md:p-10">
            <h3 className="text-2xl font-heading font-bold text-foreground mb-8">Tell us about your project</h3>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground/60 uppercase tracking-wider transition-colors duration-500">Your Name</label>
                <input 
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-white/40 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-foreground placeholder-foreground/30 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-500"
                />
              </div>

              <div className="flex flex-col gap-2 mt-2">
                <label className="text-sm font-medium text-foreground/60 uppercase tracking-wider transition-colors duration-500">Which service do you need?</label>
                <div className="flex flex-wrap gap-3 mt-2">
                  {SERVICES.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-500 border ${
                        selectedService === service 
                          ? 'bg-cyan-500 text-white border-cyan-400' 
                          : 'bg-black/5 dark:bg-white/5 text-foreground/70 border-black/10 dark:border-white/10 hover:bg-black/10 dark:hover:bg-white/10 hover:text-foreground'
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-2">
                <label className="text-sm font-medium text-foreground/60 uppercase tracking-wider transition-colors duration-500">Detailed Description</label>
                <textarea 
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your goals, timeline, and any specific requirements..."
                  className="w-full bg-white/40 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-4 text-foreground placeholder-foreground/30 min-h-[150px] focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-500 resize-none"
                />
              </div>

              <button 
                type="submit"
                className="mt-4 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-cyan-500/25 transition-all w-full md:w-auto self-end"
              >
                Send Request via WhatsApp <Send className="size-4" />
              </button>
            </form>
          </GlassCard>
        </motion.div>

      </div>
    </section>
  );
}
