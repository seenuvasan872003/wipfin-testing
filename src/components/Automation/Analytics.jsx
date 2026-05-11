"use client";

import { motion } from "framer-motion";
import { Activity, BarChart3, LineChart, PieChart, Bell } from "lucide-react";
import data from "@/data/Automation/Analytics.json";

const Analytics = () => {
  return (
    <section className="py-20 md:py-32 bg-[#05105A] relative overflow-hidden">
      {/* Deep Space Background Accents */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[160px] -z-0 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[160px] -z-0 -translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Visualizer Container */}
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-6 md:p-12 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.3)]">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[9px] font-black text-blue-200 uppercase tracking-[0.3em]">Neural Core Active</span>
                </div>
                <div className="text-[8px] font-bold text-white/30 uppercase tracking-widest">TS-9982-FX</div>
              </div>
              
              <div className="space-y-10">
                 {/* Bar Chart Visualization */}
                 <div className="h-32 bg-white/[0.02] rounded-2xl border border-white/5 flex items-end px-6 pb-3 relative overflow-hidden">
                   <div className="absolute top-3 left-4 text-[8px] font-black text-white/10 uppercase tracking-widest">Efficiency Load</div>
                   <div className="flex gap-2.5 w-full items-end h-3/4">
                      {[60, 85, 45, 95, 65, 80, 55, 90, 70, 80, 50, 75].map((h, i) => (
                        <motion.div 
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${h}%` }}
                          transition={{ delay: i * 0.05, duration: 1 }}
                          className="flex-1 bg-gradient-to-t from-blue-600/50 to-blue-400/80 rounded-t-md"
                        />
                      ))}
                   </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 rounded-[1.5rem] bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-all group">
                      <p className="text-[9px] font-black text-blue-300 uppercase tracking-widest mb-2 opacity-60">Accuracy Rate</p>
                      <p className="text-3xl font-black text-white italic group-hover:scale-105 transition-transform origin-left">99.98<span className="text-lg">%</span></p>
                    </div>
                    <div className="p-6 rounded-[1.5rem] bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-all group">
                      <p className="text-[9px] font-black text-blue-300 uppercase tracking-widest mb-2 opacity-60">Process Speed</p>
                      <p className="text-3xl font-black text-white italic group-hover:scale-105 transition-transform origin-left">0.03<span className="text-lg">s</span></p>
                    </div>
                 </div>
              </div>
            </div>

            {/* Decorative Floating Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="flex items-center gap-4 text-blue-300 font-black tracking-[0.4em] uppercase text-[9px] mb-6">
              <span className="w-10 h-px bg-blue-500" /> {data.badge}
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-[0.95] tracking-tighter uppercase italic mb-6">
              Real-Time <br /> 
              <span className="text-blue-400 non-italic">Intelligence</span>
            </h2>
            <p className="text-lg text-blue-100/60 font-light mb-10 leading-relaxed max-w-lg italic">
              {data.content}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-10">
              {data.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-4 text-white group border-b border-white/5 pb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:w-6 transition-all duration-500" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity italic">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
