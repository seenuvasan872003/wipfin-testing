"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Zap, Gauge, Search, Database } from "lucide-react";
import data from "@/data/Service/AutomationTech.json";

const iconMap = {
  Zap,
  Gauge,
  Search,
  Database
};

const AutomationTech = () => {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">{data.badge}</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#05105A] leading-[1] tracking-tighter uppercase italic mb-8">
              Powered by <br /> 
              <span className="text-blue-600 non-italic">Intelligent</span> <br /> 
              Automation
            </h2>
            <p className="text-xl text-gray-600 font-medium leading-relaxed mb-8">
              {data.subheading}
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {data.features.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                  <span className="text-gray-700 font-bold text-sm tracking-tight uppercase italic">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {data.boxes.map((box, i) => {
              const Icon = iconMap[box.icon];
              return (
                <div key={i} className={`p-10 rounded-[2.5rem] ${i % 3 === 0 ? 'bg-[#05105A] text-white' : 'bg-gray-50 border border-gray-100 text-[#05105A]'} flex flex-col items-center justify-center text-center group hover:-translate-y-2 transition-all duration-500 shadow-xl`}>
                  <Icon className={`w-10 h-10 mb-4 ${i % 3 === 0 ? 'text-blue-400' : 'text-blue-600'}`} />
                  <span className="text-xs font-black uppercase tracking-widest">{box.label}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AutomationTech;
