import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-12 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/40">
              Engineering Student / AI Developer
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-8xl lg:text-9xl font-serif italic leading-[1.1] tracking-tighter mb-8"
          >
            Building <br/>digital <br/><span className="text-white/30">legacies.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base md:text-lg max-w-md text-white/50 leading-relaxed italic mb-12 font-light"
          >
            Focused on building AI products and modern digital experiences at Saveetha Engineering College.
          </motion.p>
        </div>

        <div className="md:col-span-12 lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1], delay: 0.8 }}
            className="w-64 h-80 md:w-80 md:h-[450px] rounded-full overflow-hidden border border-white/10 p-2 grayscale hover:grayscale-0 transition-all duration-1000"
          >
            <div className="w-full h-full rounded-full overflow-hidden">
               <img 
                src="/profile.jpg" 
                alt="Joshua Daniel A"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1.5, delay: 1.2 }}
        className="absolute bottom-12 left-12 text-[10px] uppercase tracking-[0.4em]"
      >
        Located: Chennai, India
      </motion.div>

      {/* Decorative vertical lines */}
      <div className="absolute top-0 right-1/4 w-px h-screen bg-white/5 -z-10" />
      <div className="absolute top-0 right-1/2 w-px h-screen bg-white/5 -z-10" />
    </section>
  );
}
