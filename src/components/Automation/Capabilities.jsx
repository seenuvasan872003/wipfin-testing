"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, CreditCard, Banknote, Layers, PieChart, CheckSquare,
  X, Check, ArrowRight, Zap, Database, Clock, Activity, Cpu
} from "lucide-react";
import data from "@/data/Automation/Capabilities.json";

const iconMap = {
  FileText,
  CreditCard,
  Banknote,
  Layers,
  PieChart,
  CheckSquare
};

const Capabilities = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-3 text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 bg-blue-50 px-4 py-2 rounded-full">
               <Cpu className="w-3 h-3" /> {data.badge}
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-[#05105A] leading-[0.9] tracking-tighter uppercase italic">
              Advanced <br /> 
              <span className="text-blue-600 non-italic">Scoping</span>
            </h2>
          </motion.div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-6 gap-6 md:auto-rows-[240px]">
          {data.items.map((item, idx) => {
            const Icon = iconMap[item.icon] || Zap;
            // Define bento grid spans based on index
            const spans = [
              "md:col-span-3 md:row-span-2", // 1
              "md:col-span-3 md:row-span-1", // 2
              "md:col-span-3 md:row-span-1", // 3
              "md:col-span-2 md:row-span-1", // 4
              "md:col-span-2 md:row-span-1", // 5
              "md:col-span-2 md:row-span-1", // 6
            ];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedItem(item)}
                className={`${spans[idx] || "md:col-span-2"} group relative bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-10 overflow-hidden hover:border-blue-500 hover:shadow-[0_40px_100px_rgba(5,16,90,0.08)] transition-all duration-700 cursor-pointer`}
              >
                {/* Background Decor */}
                <div className={`absolute -right-8 -bottom-8 w-48 h-48 bg-gradient-to-tr ${item.color} opacity-[0.03] group-hover:opacity-[0.08] rounded-full transition-all duration-700`} />

                <div className="relative z-10 h-full flex flex-col">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${item.color} text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl md:text-2xl font-black text-[#05105A] mb-3 tracking-tighter uppercase italic group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-400 font-light leading-relaxed mb-6 text-sm max-w-xs line-clamp-2 md:line-clamp-none">
                    {item.description}
                  </p>

                  <div className="mt-auto flex items-center gap-4 text-blue-600 font-black text-[9px] uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all">
                    Explore Node <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-[#05105A]/95 backdrop-blur-2xl"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-6xl bg-white rounded-[4rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-full max-h-[85vh]"
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-8 right-8 z-30 w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-[#05105A] hover:bg-red-500 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Visual & Header */}
              <div className={`md:w-1/2 p-12 md:p-20 bg-gradient-to-tr ${selectedItem.color} flex flex-col justify-between relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-full h-full opacity-10">
                   <div className="text-[30vw] font-black text-white leading-none -translate-x-1/4 -translate-y-1/4 italic uppercase">CAPS</div>
                </div>

                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md text-white flex items-center justify-center mb-12 shadow-2xl border border-white/30">
                    {React.createElement(iconMap[selectedItem.icon] || Zap, { className: "w-10 h-10" })}
                  </div>
                  <h3 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase italic leading-[0.85]">
                    {selectedItem.title}
                  </h3>
                  <p className="text-white/80 font-light leading-relaxed text-xl max-w-md">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="relative z-10 pt-12 flex items-center gap-6">
                   <div className="h-px flex-1 bg-white/20" />
                   <span className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Operational Framework v2.0</span>
                </div>
              </div>

              {/* Right Column: Technical Details */}
              <div className="md:w-1/2 p-12 md:p-20 overflow-y-auto bg-gray-50/50">
                <div className="space-y-16">
                  <div>
                    <h4 className="flex items-center gap-4 text-[11px] font-black text-blue-600 uppercase tracking-[0.4em] mb-10">
                      <Activity className="w-4 h-4" /> Technical Capability Stack
                    </h4>
                    <div className="grid gap-6">
                      {selectedItem.features.map((feature, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all"
                        >
                          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-inner">
                            <Check className="w-5 h-5" />
                          </div>
                          <span className="text-gray-800 font-bold text-sm md:text-base tracking-tight">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-8">
                    <button className="group w-full py-8 rounded-3xl bg-[#05105A] text-white font-black text-[12px] uppercase tracking-[0.3em] hover:bg-blue-600 transition-all flex items-center justify-center gap-6 shadow-[0_20px_50px_rgba(5,16,90,0.2)]">
                      Configure Integration <Clock className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    </button>
                    <p className="text-center mt-8 text-[9px] font-bold text-gray-400 uppercase tracking-widest italic">
                      Dedicated Support Lead Assigned Automatically
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Capabilities;
