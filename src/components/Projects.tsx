import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "AI-Powered Research Tool",
    category: "Artificial Intelligence",
    image: "https://picsum.photos/seed/ai/800/600",
    description: "Developing intelligent tools to assist in data analysis and automated research synthesization.",
    tech: ["Python", "Gemini API", "Tailwind"],
    github: "https://github.com/JoshuaDaniel-Alex",
    link: "#"
  },
  {
    title: "Network Security Protocol",
    category: "Cybersecurity",
    image: "https://picsum.photos/seed/network/800/600",
    description: "A minimal implementation of a custom networking protocol for secure data transmission.",
    tech: ["C Language", "Networking", "Cryptography"],
    github: "https://github.com/JoshuaDaniel-Alex",
    link: "#"
  },
  {
    title: "Modern Portfolio UI",
    category: "Web Development",
    image: "https://picsum.photos/seed/ui/800/600",
    description: "A premium, monochrome portfolio design with advanced Framer Motion animations.",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    github: "https://github.com/JoshuaDaniel-Alex",
    link: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 bg-brand-black border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-white/30 mb-4 block">Selected Works</span>
            <h2 className="text-4xl md:text-6xl font-serif italic">Curated Projects</h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-xs text-white/30 text-right hidden md:block text-xs uppercase tracking-widest font-light"
          >
            A deliberate selection of technical challenges and digital explorations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-brand-black p-12 group border-white/5 border-[0.5px]"
    >
      <div className="relative aspect-[16/9] overflow-hidden mb-12 bg-white/5 grayscale group-hover:grayscale-0 transition-all duration-1000 ease-[0.23,1,0.32,1]">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 scale-100 group-hover:scale-105 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
             <span className="text-[10px] uppercase tracking-[0.4em] font-bold border border-white px-6 py-3">View Project</span>
        </div>
      </div>
      
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 italic">{project.category}</span>
          <span className="text-[10px] font-mono text-white/10 italic">— 0{index + 1}</span>
        </div>
        <h3 className="text-3xl font-serif italic tracking-tight">{project.title}</h3>
        <p className="text-white/40 leading-relaxed font-light text-sm italic line-clamp-2">
          {project.description}
        </p>
        <div className="flex gap-4 pt-4 border-t border-white/5">
           <a href={project.github} className="text-[10px] uppercase tracking-widest text-white/60 hover:text-white transition-colors">GitHub</a>
           <a href={project.link} className="text-[10px] uppercase tracking-widest text-white/60 hover:text-white transition-colors">Live Demo</a>
        </div>
      </div>
    </motion.div>
  );
}
