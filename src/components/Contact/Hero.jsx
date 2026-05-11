"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Headphones, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center bg-[#05105A] overflow-hidden py-24">
      {/* Connectivity Animation (Background) */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-400 rounded-full shadow-[0_0_50px_rgba(96,165,250,1)] animate-ping" />
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [1, 2], opacity: [0.3, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 1.5, ease: "easeOut" }}
              className="absolute inset-0 border border-blue-400/20 rounded-full"
            />
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 mb-8 font-black text-[10px] text-blue-300 tracking-[0.4em] uppercase backdrop-blur-md shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            WIPFIN GLOBAL HUB : READY
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 tracking-tighter leading-tight uppercase italic">
            Establish <br />
            <span className="text-blue-400 non-italic drop-shadow-[0_0_30px_rgba(96,165,250,0.3)]">Strategic</span> Contact
          </h2>
          
          <p className="text-lg md:text-xl text-blue-100/70 font-light leading-relaxed mb-12 max-w-2xl italic">
            Connect with WIPFIN to discover how AI-powered finance and accounting solutions can streamline your operations and accelerate business growth.
          </p>
          
          <div className="flex flex-wrap gap-6 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-blue-600 text-white rounded-full font-black text-sm hover:bg-blue-500 transition-all shadow-[0_20px_50px_rgba(37,99,235,0.3)] uppercase flex items-center gap-3 group"
            >
              Book Session <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full font-black text-sm hover:bg-white/10 transition-all backdrop-blur-md uppercase flex items-center gap-3 group"
            >
              Talk to Expert <Headphones className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Massive Typography Backdrop (Optional, keeping it subtle) */}
      <div className="absolute top-1/2 left-0 w-full flex justify-center pointer-events-none z-10 -translate-y-1/2 overflow-hidden">
        <h1 className="text-[20vw] font-black text-white leading-none tracking-tighter opacity-[0.02] select-none uppercase italic">
          CONNECT
        </h1>
      </div>
    </section>
  );
};

export default Hero;
