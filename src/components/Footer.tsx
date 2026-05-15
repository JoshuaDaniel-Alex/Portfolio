import { ReactNode } from "react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 bg-brand-black flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5">
      <div className="flex gap-8">
        <FooterLink href="https://github.com/JoshuaDaniel-Alex">GitHub</FooterLink>
        <FooterLink href="#">LinkedIn</FooterLink>
        <FooterLink href="#">X / Twitter</FooterLink>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">Available for collaboration</span>
      </div>

      <div className="text-[10px] uppercase tracking-[0.3em] font-medium text-white/20">
        © 2026 JOSHUA DANIEL
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 hover:opacity-100 transition-opacity">
      {children}
    </a>
  );
}
