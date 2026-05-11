"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import data from "@/data/Automation/ProcessFlow.json";

const ProcessFlow = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="py-20 md:py-32 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-black tracking-[0.5em] uppercase text-[9px] mb-6 block px-4 py-2 bg-blue-50 w-fit rounded-full">
              {data.badge}
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-[#05105A] leading-[0.9] tracking-tighter uppercase italic">
              Lifecycle <br /> 
              <span className="text-blue-600 non-italic">Methodology</span>
            </h2>
          </motion.div>
        </div>

        <div className="relative">
          {/* Central Progress Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gray-100 -translate-x-1/2 hidden md:block" />
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[3px] bg-blue-600 -translate-x-1/2 hidden md:block z-20 shadow-[0_0_20px_rgba(37,99,235,0.4)]" 
          />

          <div className="space-y-16 md:space-y-24">
            {data.steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`relative flex flex-col md:flex-row items-center gap-10 md:gap-24 ${
                  i % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Visual Marker */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-blue-600 z-30 shadow-[0_0_15px_rgba(37,99,235,0.3)] hidden md:block" />

                {/* Big Number Backdrop */}
                <span className="absolute -top-12 left-0 text-[8rem] font-black text-gray-50 -z-0 opacity-50 italic group-hover:text-blue-50 transition-all">
                  0{i + 1}
                </span>

                <div className="w-full md:w-[45%] relative z-10">
                   <div className="p-8 md:p-10 bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-gray-100 hover:border-blue-100 hover:shadow-[0_40px_100px_rgba(5,16,90,0.04)] transition-all duration-700 group">
                      <div className="flex items-center gap-6 mb-6">
                         <div className="w-10 h-10 rounded-xl bg-[#05105A] text-white flex items-center justify-center font-black italic shadow-lg group-hover:scale-110 transition-transform">
                            {i + 1}
                         </div>
                         <div className="h-px flex-1 bg-gray-100" />
                      </div>

                      <h3 className="text-2xl font-black text-[#05105A] mb-6 uppercase tracking-tighter italic leading-tight group-hover:text-blue-600 transition-colors">
                        {step.title}
                      </h3>
                      
                      <p className="text-gray-500 font-light text-base leading-relaxed italic">
                        {step.desc}
                      </p>

                      <div className="mt-8 flex flex-wrap gap-2">
                         {['Validated', 'Loop Ready'].map(tag => (
                           <span key={tag} className="text-[8px] font-black text-blue-600/40 uppercase tracking-widest border border-blue-100 px-3 py-1 rounded-full">{tag}</span>
                         ))}
                      </div>
                   </div>
                </div>

                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Global Efficiency Target */}
        <div className="mt-24 flex flex-col items-center justify-center text-center">
           <div className="w-px h-16 bg-gradient-to-b from-blue-600 to-transparent mb-8" />
           <p className="text-[10px] font-black text-[#05105A] uppercase tracking-[0.5em] mb-4">Efficiency Target</p>
           <p className="text-6xl md:text-8xl font-black text-[#05105A] leading-none tracking-tighter italic opacity-10">99.8%</p>
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;
