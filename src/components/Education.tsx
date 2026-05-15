import { motion } from "motion/react";

const education = [
  {
    institution: "Saveetha Engineering College",
    degree: "B.E. Computer Science and Engineering",
    period: "2024 — Present",
    details: "1st Year, CGPA: 8",
    description: "Focusing on fundamental computing principles, programming, and emerging AI technologies."
  },
  // Add more as needed
];

export default function Education() {
  return (
    <section className="py-32 px-6 md:px-12 bg-brand-black border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/3">
             <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <div className="w-12 h-[px] bg-white/20 mb-4" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30">Academic Path</span>
              <h2 className="text-4xl font-serif mt-8 leading-tight italic">Education <br/>& Experience</h2>
            </motion.div>
          </div>

          <div className="md:w-2/3 border-l border-white/5 pl-8 md:pl-16 space-y-24">
            {education.map((edu, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative pb-1"
              >
                <div className="absolute -left-[37px] md:-left-[69px] top-2 w-3 h-3 bg-brand-black rounded-full border-4 border-white/10" />
                
                <span className="text-[10px] uppercase tracking-widest font-bold text-white/20 mb-2 block">{edu.period}</span>
                <h3 className="text-2xl font-serif mb-2 italic">{edu.degree}</h3>
                <h4 className="text-sm uppercase tracking-widest text-white/50 mb-6">{edu.institution}</h4>
                
                <div className="inline-block px-3 py-1 bg-white/5 text-[10px] uppercase tracking-widest mb-6"> {edu.details}</div>

                <p className="text-white/40 leading-relaxed max-w-lg font-light text-sm italic">
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
