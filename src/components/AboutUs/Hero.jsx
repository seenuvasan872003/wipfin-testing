"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center bg-[#05105A] overflow-hidden py-24">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4" />
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 mb-8 font-black text-[10px] text-blue-300 tracking-[0.4em] uppercase backdrop-blur-sm shadow-xl">
            <Sparkles className="w-3 h-3 text-blue-400 animate-pulse" />
            WIPFIN INTELLIGENCE : GLOBAL
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 tracking-tighter leading-tight uppercase italic">
            Architecting <br />
            <span className="text-blue-400 non-italic drop-shadow-[0_0_30px_rgba(96,165,250,0.3)]">Financial</span> Excellence
          </h1>
          
          <p className="text-lg md:text-xl text-blue-100/70 font-light leading-relaxed mb-12 max-w-2xl italic">
            Precision in finance. Power in outsourcing. We engineer financial foundations using elite talent and proprietary AI-driven automation.
          </p>
          
          <div className="flex flex-wrap gap-6 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-blue-600 text-white rounded-full font-black text-sm hover:bg-blue-500 transition-all shadow-[0_20px_50px_rgba(37,99,235,0.3)] uppercase flex items-center gap-3 group"
            >
              Start Partnership <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full font-black text-sm hover:bg-white/10 transition-all backdrop-blur-md uppercase flex items-center gap-3 group"
            >
              View Capability <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
