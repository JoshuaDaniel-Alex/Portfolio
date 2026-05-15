import { motion } from "motion/react";

const skills = [
  { name: "Python", level: 60 },
  { name: "C Language", level: 60 },
  { name: "HTML", level: 50 },
  { name: "CSS / Tailwind", level: 50 },
  { name: "Problem Solving", level: 70 },
  { name: "Networking", level: 45 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 md:px-12 bg-brand-black border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-24"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/30 mb-4 block">Competencies</span>
          <h2 className="text-4xl md:text-6xl font-serif italic">Hard Skills & Technical Stack</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-brand-black p-12 group hover:bg-white/5 transition-colors duration-500"
    >
      <div className="relative">
        <div className="flex justify-between items-end mb-4">
           <h3 className="text-xl font-serif">{skill.name}</h3>
           <span className="text-[10px] tabular-nums text-white/30">{skill.level}%</span>
        </div>
        
        <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
           <motion.div
            initial={{ left: "-100%" }}
            whileInView={{ left: `${skill.level - 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 bg-white/60"
          />
        </div>
      </div>
    </motion.div>
  );
}
