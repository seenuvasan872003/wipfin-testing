"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Search, Database, Cpu, Zap, Activity } from "lucide-react";
import data from "@/data/Automation/Workflow.json";

const iconMap = {
  Search,
  Database,
  Cpu,
  Zap
};

const Workflow = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} id="automation-engine" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/40 rounded-full blur-[120px] -z-0 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-50/40 rounded-full blur-[120px] -z-0 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-3 text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 bg-blue-50 px-4 py-2 rounded-full">
              <Activity className="w-3 h-3 animate-pulse" /> {data.badge}
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-[#05105A] leading-[0.9] tracking-tighter uppercase italic">
              Engine <br /> 
              <span className="text-blue-600 non-italic">Architecture</span>
            </h2>
            <p className="mt-8 text-gray-400 font-light max-w-xl mx-auto leading-relaxed text-sm md:text-base">
              {data.description}
            </p>
          </motion.div>
        </div>

        <div className="relative h-[1000px] md:h-[1000px]">
          {/* Seamless Flow Path (S-Curve) */}
          <svg 
            className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-full hidden md:block overflow-visible"
            viewBox="0 0 600 1200"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Background Path */}
            <path 
              d="M300 0 C300 200 550 200 550 400 C550 600 50 600 50 800 C50 1000 300 1000 300 1200" 
              stroke="#F3F4F6" 
              strokeWidth="6" 
              strokeLinecap="round" 
            />
            {/* Animated Progress Path */}
            <motion.path 
              d="M300 0 C300 200 550 200 550 400 C550 600 50 600 50 800 C50 1000 300 1000 300 1200" 
              stroke="url(#automation-gradient)" 
              strokeWidth="6" 
              strokeLinecap="round" 
              style={{ pathLength }}
            />
            <defs>
              <linearGradient id="automation-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#05105A" />
              </linearGradient>
            </defs>
          </svg>

          {/* Icon Anchors & Content */}
          <div className="absolute inset-0 z-20">
            {data.steps.map((step, idx) => {
              const Icon = iconMap[step.icon] || Zap;
              const positions = [
                { left: '50%', top: '0%' },
                { left: '91.66%', top: '33.33%' },
                { left: '8.33%', top: '66.66%' },
                { left: '50%', top: '100%' }
              ];
              const pos = positions[idx];

              return (
                <div 
                  key={step.title} 
                  className="absolute w-full flex items-center"
                  style={{ top: pos.top, height: '0px' }}
                >
                  {/* Icon Node */}
                  <div 
                    className="hidden md:flex absolute -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                    style={{ left: pos.left }}
                  >
                     <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        className="w-16 h-16 rounded-full bg-white border-4 border-gray-50 shadow-xl flex items-center justify-center text-[#05105A] z-10"
                     >
                        <Icon className="w-6 h-6" />
                     </motion.div>
                     <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-10 scale-150" />
                  </div>

                  {/* Text Content */}
                  <motion.div
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className={`w-full flex ${idx % 2 === 0 ? "justify-start md:pr-[60%]" : "justify-end md:pl-[60%] flex-row-reverse"}`}
                  >
                    <div className={`max-w-md p-6 md:p-0 ${idx % 2 === 0 ? "text-left md:text-right" : "text-left"}`}>
                      <span className="text-[9px] font-black text-blue-600 uppercase tracking-[0.4em] mb-3 block">
                        Phase 0{idx + 1}
                      </span>
                      <h3 className="text-2xl md:text-4xl font-black text-[#05105A] mb-4 uppercase tracking-tighter italic leading-tight">
                        {step.title}
                      </h3>
                      <p className="text-gray-500 font-light leading-relaxed text-sm">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Global Latency Spec */}
        <div className="mt-20 pt-16 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 opacity-50">
           <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-black text-[#05105A] uppercase tracking-widest">Loop Synchronized</span>
           </div>
           <div className="flex gap-8">
              <div className="text-center">
                 <p className="text-lg font-black text-[#05105A] mb-1 italic">0.02ms</p>
                 <p className="text-[7px] font-bold text-gray-400 uppercase tracking-widest">Process Delay</p>
              </div>
              <div className="text-center border-l border-gray-100 pl-8">
                 <p className="text-lg font-black text-[#05105A] mb-1 italic">99.9%</p>
                 <p className="text-[7px] font-bold text-gray-400 uppercase tracking-widest">Integrity</p>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
