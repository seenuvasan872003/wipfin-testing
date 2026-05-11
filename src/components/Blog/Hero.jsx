"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import data from "@/data/Blog/Hero.json";

const Hero = () => {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-[#05105A] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-blue-400 font-black tracking-[0.5em] uppercase text-[9px] mb-8 block">
            {data.badge}
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase italic mb-8">
            Insights, <br />
            <span className="text-blue-500 non-italic">Innovation & Intelligence</span>
          </h1>
          <p className="max-w-2xl mx-auto text-blue-100/60 font-light text-lg md:text-xl italic mb-12">
            {data.subheading}
          </p>

          <div className="max-w-xl mx-auto relative mb-16">
            <input 
              type="text" 
              placeholder={data.searchPlaceholder}
              className="w-full bg-white/5 border border-white/10 rounded-full py-5 px-8 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all backdrop-blur-sm"
            />
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20 w-5 h-5" />
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {data.ctas.map((cta, i) => (
              <button
                key={i}
                className={`px-10 py-4 rounded-full font-black text-[10px] uppercase tracking-widest transition-all ${
                  cta.primary 
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-[0_20px_40px_rgba(37,99,235,0.2)]' 
                    : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                }`}
              >
                {cta.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
