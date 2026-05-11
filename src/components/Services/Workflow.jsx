"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Search, Compass, Cpu, Gauge } from "lucide-react";
import data from "@/data/Service/Workflow.json";

const iconMap = {
  Search,
  Compass,
  Cpu,
  Gauge
};

const Workflow = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="py-24 md:py-40 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-32">
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">{data.badge}</span>
          <h2 className="text-5xl md:text-7xl font-black text-[#05105A] leading-[0.9] tracking-tighter uppercase italic">
            Execution <span className="text-blue-600 non-italic">Protocol</span>
          </h2>
          <p className="mt-8 text-gray-500 font-light max-w-xl mx-auto leading-relaxed">
            {data.description}
          </p>
        </div>

        <div className="relative">
          {/* Central Flow Line (High-End Digital Rail) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-2.5 bg-gray-100/50 backdrop-blur-sm rounded-full hidden md:block" />
          
          {/* Animated Progress Line (Glowing Core - Hero Blue) */}
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-2.5 bg-gradient-to-b from-[#05105A] via-blue-900 to-[#05105A] rounded-full hidden md:block z-10 shadow-[0_0_30px_rgba(5,16,90,0.3)]" 
          />

          {/* Phase Markers on the Rail */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-2.5 hidden md:block z-20 pointer-events-none">
            {data.steps.map((_, i) => (
              <div 
                key={i} 
                className="absolute w-full h-2.5 bg-[#05105A]/20 rounded-full" 
                style={{ top: `${(i / (data.steps.length - 1)) * 100}%` }}
              />
            ))}
          </div>

          <div className="space-y-24 md:space-y-0">
            {data.steps.map((step, idx) => {
              const Icon = iconMap[step.icon];
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center gap-12 md:gap-0 ${
                    idx % 2 !== 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Container */}
                  <div className={`flex-1 w-full md:w-auto ${
                    idx % 2 !== 0 ? "md:pl-40 text-left" : "md:pr-40 md:text-right"
                  }`}>
                    <div className={`max-w-md mx-auto ${idx % 2 !== 0 ? "md:ml-0" : "md:mr-0"}`}>
                      <span className="text-blue-600 font-black text-xs uppercase tracking-widest mb-4 block italic">
                        Phase 0{idx + 1}
                      </span>
                      <h3 className="text-3xl md:text-4xl font-black text-[#05105A] mb-4 uppercase tracking-tighter italic">
                        {step.title}
                      </h3>
                      <p className="text-gray-500 font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Flow Anchor (Icon) with Gap */}
                  <div className="relative z-30 flex items-center justify-center">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white ring-[12px] ring-white shadow-2xl flex items-center justify-center group">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-50 flex items-center justify-center text-[#05105A] group-hover:bg-[#05105A] group-hover:text-white transition-all duration-700">
                        <Icon className="w-6 h-6 md:w-8 md:h-8" />
                      </div>
                      
                      {/* Pulse Effect */}
                      <div className="absolute inset-0 rounded-full border border-blue-400 animate-ping opacity-20 scale-75" />
                    </div>
                  </div>

                  {/* Spacer for alignment */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
