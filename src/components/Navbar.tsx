import { ReactNode } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-8 border-b border-white/5 backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center font-serif italic text-sm group-hover:bg-white group-hover:text-brand-black transition-all">J</div>
        <span className="text-[10px] uppercase tracking-[0.4em] font-medium hidden sm:block">Joshua Daniel A.</span>
      </div>
      
      <div className="hidden md:flex items-center gap-10">
        <NavLink href="#about">Overview</NavLink>
        <NavLink href="#skills">Skills</NavLink>
        <NavLink href="#projects">Work</NavLink>
        <NavLink href="#contact">Contact</NavLink>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:block text-[10px] uppercase tracking-widest text-white/40">
          6379 492 371
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/JoshuaDaniel-Alex" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity">
            <Github size={18} strokeWidth={1.5} />
          </a>
          <a href="mailto:ajdaniel128@gmail.com" className="hover:opacity-60 transition-opacity">
            <Mail size={18} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a 
      href={href} 
      className="text-xs uppercase tracking-[0.2em] font-medium hover:opacity-50 transition-opacity"
    >
      {children}
    </a>
  );
}
