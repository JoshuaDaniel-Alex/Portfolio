import { ReactNode } from "react";
import { motion } from "motion/react";
import { Mail, Phone, Linkedin, Github, Instagram, Twitter, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-brand-black text-white overflow-hidden relative border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
             <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-white/30 mb-4 block">Get In Touch</span>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-12 italic">Let's build <br/><span className="text-white/30 not-italic">the future.</span></h2>
            </motion.div>
            
            <div className="space-y-10 mb-16">
              <ContactItem icon={<Mail size={18} strokeWidth={1.5} />} label="Inquiries" value="ajdaniel128@gmail.com" href="mailto:ajdaniel128@gmail.com" />
              <ContactItem icon={<Phone size={18} strokeWidth={1.5} />} label="Connection" value="+91 6379 492 371" href="tel:+916379492371" />
            </div>

            <div className="flex gap-4">
              <SocialIcon icon={<Github size={18} strokeWidth={1.5} />} href="https://github.com/JoshuaDaniel-Alex" />
              <SocialIcon icon={<Twitter size={18} strokeWidth={1.5} />} href="#" />
              <SocialIcon icon={<Instagram size={18} strokeWidth={1.5} />} href="#" />
              <SocialIcon icon={<Linkedin size={18} strokeWidth={1.5} />} href="#" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl p-8 md:p-14 border border-white/5 rounded-[40px]"
          >
            <form className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <InputGroup label="Identity" placeholder="Your Name" />
                <InputGroup label="Email Address" placeholder="Email" type="email" />
              </div>
              <InputGroup label="Context" placeholder="Subject" />
              <div className="flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/20">Manifesto</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell me about your vision..."
                  className="bg-transparent border-b border-white/10 pb-4 focus:border-white transition-colors outline-none resize-none placeholder:text-white/10 italic text-sm"
                />
              </div>
              <button className="w-full py-6 bg-white text-brand-black uppercase tracking-[0.5em] font-bold text-[10px] hover:bg-opacity-90 transition-all active:scale-[0.98] rounded-full">
                Transmit Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-serif font-black opacity-[0.02] whitespace-nowrap pointer-events-none select-none">
        JOSHUA DANIEL
      </div>
    </section>
  );
}

function ContactItem({ icon, label, value, href }: { icon: ReactNode; label: string; value: string; href: string }) {
  return (
    <a href={href} className="flex items-center gap-6 group">
      <div className="p-4 border border-white/10 group-hover:bg-white group-hover:text-brand-black transition-all duration-500 rounded-full">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/20 mb-1">{label}</p>
        <p className="text-xl font-serif italic group-hover:opacity-60 transition-opacity">{value}</p>
      </div>
    </a>
  );
}

function SocialIcon({ icon, href }: { icon: ReactNode, href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="p-4 border border-white/10 rounded-full hover:bg-white hover:text-brand-black transition-all">
      {icon}
    </a>
  );
}

function InputGroup({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <div className="flex flex-col gap-4">
      <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/20">{label}</label>
      <input 
        type={type}
        placeholder={placeholder}
        className="bg-transparent border-b border-white/10 pb-4 focus:border-white transition-colors outline-none placeholder:text-white/10 text-sm"
      />
    </div>
  );
}
