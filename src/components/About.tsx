import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-brand-black border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 sticky top-32">
             <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              <div className="w-12 h-[px] bg-white/20" />
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/40">Philosophy</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif mt-8 leading-tight italic"
            >
              Crafting code with <br/><span className="text-white/40 not-italic">discipline & heart.</span>
            </motion.h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <p className="text-xl md:text-2xl leading-relaxed text-white/80 font-light italic">
                I am a passionate Computer Science student who believes in teamwork, discipline, and creativity. I am a quick learner constantly exploring new opportunities to grow both personally and professionally.
              </p>
              
              <p className="text-lg leading-relaxed text-white/40 font-light">
                Engineering student at Saveetha Engineering College, focused on building AI products and modern digital experiences. I believe that technology should be as beautiful as it is functional.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-white/5">
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4 text-white/30">Career Purpose</h3>
                  <p className="text-white/70 text-sm leading-relaxed">Building a successful career by mastering advanced technical frameworks and contributing to the AI revolution.</p>
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4 text-white/30">Current Focus</h3>
                  <p className="text-white/70 text-sm leading-relaxed">Deepening expertise in problem solving and advanced programming paradigms.</p>
                </div>
              </div>

              <div className="pt-12">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-white/30">Core Competencies</h3>
                <div className="flex flex-wrap gap-4">
                  {["AI Development", "Networking", "Creative Code", "Technical Analysis"].map((interest) => (
                    <span key={interest} className="px-6 py-2 border border-white/5 rounded-full text-[10px] uppercase tracking-widest font-medium hover:bg-white hover:text-brand-black transition-all">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
