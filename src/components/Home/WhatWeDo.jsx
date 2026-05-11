"use client";

import { motion } from "framer-motion";
import { Globe, Cpu, Database, Zap, Shield, ArrowRight } from "lucide-react";
import content from "@/data/Home/whatWeDo.json";

const iconMap = [Globe, Cpu, Database, Zap];

export default function WhatWeDo() {
  return (
    <section 
      id="about-us" 
      className="py-24 md:py-40 relative overflow-hidden bg-[#05105A] text-white"
    >
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="max-w-4xl mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[2px] w-12 bg-blue-500" />
              <span className="text-xs font-black tracking-[0.5em] uppercase text-blue-400">About Us // Our Philosophy</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-black mb-10 leading-[0.9] tracking-tighter italic uppercase bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
              {content.title}
            </h2>
            <p className="text-xl md:text-2xl text-blue-100/60 font-light leading-relaxed border-l-4 border-blue-500/30 pl-8 max-w-3xl">
              {content.description.split('\n\n')[0]}
            </p>
          </motion.div>
        </div>

        {/* The 4 Main Content Items (Pillars) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.pillars.map((pillar, idx) => {
            const Icon = iconMap[idx] || Shield;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                {/* Card Container */}
                <div className="h-full p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-500 group-hover:bg-white/10 group-hover:border-blue-500/50 group-hover:shadow-[0_20px_50px_rgba(37,99,235,0.15)] flex flex-col justify-between">
                  
                  {/* Decorative Glow */}
                  <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-blue-600/0 to-blue-600/0 group-hover:from-blue-600/5 group-hover:to-transparent transition-all duration-500 pointer-events-none" />
                  
                  <div>
                    {/* Icon & Index */}
                    <div className="flex justify-between items-start mb-12">
                      <div className="p-4 rounded-2xl bg-blue-600/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                        <Icon size={28} />
                      </div>
                      <span className="text-4xl font-black text-white/5 group-hover:text-blue-500/20 transition-colors duration-500">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300 uppercase tracking-tight leading-tight">
                      {pillar.title}
                    </h3>

                    {/* Description - Revealed on Hover with height animation */}
                    <p className="text-blue-100/40 font-light leading-relaxed group-hover:text-blue-100/80 transition-all duration-500 text-sm md:text-base">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-500 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                    Learn More <ArrowRight size={12} />
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-12 right-12 h-[2px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
              </motion.div>
            );
          })}
        </div>

        {/* Visual Showcase Section */}
        <div className="mt-16 md:mt-32 relative group">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative rounded-[2rem] md:rounded-[4rem] overflow-hidden border border-white/10 aspect-[16/10] md:aspect-[21/9] shadow-2xl"
          >
            {/* Using a high-quality finance-themed image */}
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80" 
              alt="Global Finance Intelligence"
              className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05105A] via-transparent to-[#05105A]/50" />
            
            {/* Centered Quote/Value Statement */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 sm:p-12">
              <div className="w-12 md:w-16 h-1 bg-blue-500 mb-6 md:mb-8" />
              <h3 className="text-2xl sm:text-3xl md:text-5xl font-black text-white italic uppercase tracking-[0.1em] md:tracking-[0.2em] max-w-3xl leading-[1.1]">
                Powering the <span className="text-blue-500">Autonomous</span> Future of Enterprise Finance
              </h3>
            </div>
          </motion.div>
        </div>

      </div>

    </section>
  );
}
