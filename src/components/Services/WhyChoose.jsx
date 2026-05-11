"use client";

import { motion } from "framer-motion";
import { Cpu, Globe, Layers, Users, TrendingUp, ShieldCheck } from "lucide-react";
import data from "@/data/Service/WhyChoose.json";

const iconMap = {
  Cpu,
  Globe,
  Layers,
  Users,
  TrendingUp,
  ShieldCheck
};

const WhyChoose = () => {
  return (
    <section className="py-24 md:py-32 bg-[#05105A] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/10 blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-400 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">{data.badge}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tighter uppercase italic">
            Why Enterprises <span className="text-blue-500 non-italic">Trust</span> WIPFIN
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.highlights.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-8 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tighter italic">{item.title}</h3>
                <p className="text-blue-100/50 font-light leading-relaxed group-hover:text-blue-100/80 transition-colors">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
