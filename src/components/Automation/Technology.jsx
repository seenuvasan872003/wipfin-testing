"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Brain, Shield, Lock, ChevronDown, Cpu } from "lucide-react";
import data from "@/data/Automation/Technology.json";

const iconMap = {
  Zap,
  Brain,
  Shield,
  Lock
};

const Technology = () => {
  return (
    <section className="py-20 md:py-32 bg-[#05105A] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
         <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-400 font-black tracking-[0.5em] uppercase text-[9px] mb-6 block">
              {data.badge}
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tighter uppercase italic mb-8">
              The <span className="text-blue-500 non-italic">Intelligence</span> Stack
            </h2>
            <p className="text-blue-100/60 font-light text-base leading-relaxed italic">
              {data.content}
            </p>
          </motion.div>
        </div>

        {/* Layered Infrastructure Visual */}
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center">
            {data.capabilities.map((cap, i) => (
              <React.Fragment key={i}>
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="w-full group"
                >
                  <div className="p-5 md:p-6 bg-white/5 border border-white/10 rounded-2xl md:rounded-full flex items-center justify-between hover:bg-white/[0.08] hover:border-blue-500/30 transition-all duration-500 cursor-default">
                    <div className="flex items-center gap-6">
                      <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white transition-all">
                        <span className="text-[10px] font-black italic">{i + 1}</span>
                      </div>
                      <span className="text-white/80 font-bold text-xs md:text-sm uppercase tracking-[0.2em] italic group-hover:text-blue-400 transition-colors">
                        {cap}
                      </span>
                    </div>
                    <div className="hidden md:flex items-center gap-3">
                       {['Active', 'Secure', 'Optimized'].map(status => (
                         <span key={status} className="text-[7px] font-black text-blue-300/30 uppercase tracking-widest border border-blue-300/10 px-2 py-0.5 rounded-full">{status}</span>
                       ))}
                    </div>
                  </div>
                </motion.div>
                
                {i < data.capabilities.length - 1 && (
                  <div className="h-6 w-px bg-gradient-to-b from-blue-500/20 to-transparent my-1" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Core Modules Nodes */}
        <div className="mt-24 pt-12 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8">
           {data.boxes.map((box, i) => {
              const Icon = iconMap[box.icon] || Zap;
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-blue-400 mb-4 group-hover:bg-blue-500 group-hover:text-white group-hover:scale-110 transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-white/40 font-black text-[8px] uppercase tracking-[0.3em] group-hover:text-white transition-colors">
                    {box.label}
                  </span>
                </motion.div>
              );
           })}
        </div>
      </div>
    </section>
  );
};

export default Technology;
