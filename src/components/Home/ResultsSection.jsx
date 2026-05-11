"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Zap, Award, BarChart4, Globe2 } from "lucide-react";
import resultsData from "@/data/Home/results.json";

export default function ResultsSection() {
  const icons = [TrendingUp, Zap, Users, Award];

  return (
    <section className="py-12 md:py-24 bg-white text-[#05105A] relative overflow-hidden">
      {/* Background Decor - Subtle Geometric Shapes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 border border-gray-100 rounded-full -ml-32 opacity-20" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 border border-gray-100 rounded-full -mr-48 opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-20"
        >
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">Quantifiable Impact // Wipfin</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 leading-[0.85] tracking-tighter uppercase italic">
            Performance <br /> <span className="text-blue-600 non-italic">That Speaks.</span>
          </h2>
          <p className="text-lg text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
            Our performance metrics aren't just goals—they are the baseline of our autonomous execution engine.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {resultsData.map((item, idx) => {
            const Icon = icons[idx] || BarChart4;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="relative p-10 lg:p-12 rounded-[3rem] bg-gray-50 border border-gray-100 group hover:bg-[#05105A] hover:shadow-[0_40px_100px_rgba(5,16,90,0.2)] transition-all duration-700 cursor-default flex flex-col items-center overflow-hidden"
              >
                {/* Floating Icon Decoration */}
                <div className="w-14 h-14 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-blue-600 mb-8 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 group-hover:-translate-y-2">
                  <Icon className="w-6 h-6" />
                </div>

                <p className="text-4xl lg:text-5xl font-black mb-6 text-[#05105A] tracking-tighter group-hover:text-white transition-colors">
                  {item.metric}
                </p>

                <h4 className="text-xl font-black mb-4 text-[#05105A] tracking-tighter group-hover:text-blue-400 transition-colors uppercase italic">{item.label}</h4>

                <p className="text-gray-400 text-base leading-relaxed max-w-xs mx-auto font-light group-hover:text-blue-100/60 transition-colors">
                  {item.detail}
                </p>

                {/* Hidden Decor inside card */}
                <div className="absolute -bottom-8 -right-8 opacity-0 group-hover:opacity-10 transition-opacity">
                  <Icon className="w-40 h-40 text-white" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Trust Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 pt-12 border-t border-gray-100 flex flex-wrap justify-center items-center gap-12 lg:gap-24"
        >
          {[
            { label: "Global Compliance", icon: Award },
            { label: "High-Frequency", icon: Zap },
            { label: "Global Mesh", icon: Globe2 }
          ].map((trust, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <trust.icon className="w-4 h-4 text-blue-600" />
              <span className="text-[9px] font-black text-[#05105A] uppercase tracking-[0.2em]">{trust.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
