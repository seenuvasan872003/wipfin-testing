"use client";

import { motion } from "framer-motion";
import { X, Check, ArrowRight, Zap, Shield, Activity, Lock, Globe } from "lucide-react";

const COMPARISON_DATA = {
  legacy: {
    title: "The Legacy System",
    subtitle: "Outdated Infrastructure",
    description: "Fragmented institutional protocols that struggle with latency, opacity, and manual friction.",
    points: [
      "Fragmented manual workflows requiring constant human oversight",
      "Slow month-end close cycles averaging 10-15 business days",
      "Siloed ERP systems with no cross-platform data intelligence",
      "High cost-per-transaction due to labor-intensive processing",
      "Reactive compliance — issues discovered after the fact",
      "Zero real-time visibility into cash position or ledger accuracy"
    ]
  },
  wipfin: {
    title: "The Wipfin Way",
    subtitle: "Sovereign Autonomous Engine",
    description: "A high-frequency logic layer that executes financial operations with sub-second precision and total trust.",
    points: [
      "A high-frequency logic layer that eliminates financial opacity",
      "Autonomous end-to-end handling of P2P, O2C, and R2R workflows",
      "Real-time ledger automation with sub-second reconciliation",
      "Unified sovereign ledger — single source of financial truth",
      "AI-driven smart integration across your entire tech stack",
      "99% reduction in compliance drift with proactive anomaly detection"
    ]
  }
};

export default function ComparisonSection() {
  return (
    <section className="py-12 md:py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#05105A 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-20 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[9px] font-black tracking-[0.4em] uppercase mb-6"
          >
            System Comparison
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-[#05105A] leading-[0.85] tracking-tighter italic uppercase"
          >
            Evolution <br /> <span className="text-blue-600 non-italic">of Execution.</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Legacy System Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-[3rem] bg-gray-50 border border-gray-100 p-6 md:p-12 overflow-hidden transition-all duration-700 hover:shadow-2xl hover:bg-white"
          >
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-2">{COMPARISON_DATA.legacy.subtitle}</span>
                  <h3 className="text-2xl md:text-3xl font-black text-[#05105A] tracking-tighter uppercase italic">{COMPARISON_DATA.legacy.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-500 border border-red-100">
                  <X className="w-6 h-6" />
                </div>
              </div>

              <p className="text-lg md:text-xl text-gray-500 font-light leading-relaxed mb-10 border-l-2 border-gray-200 pl-6">
                {COMPARISON_DATA.legacy.description}
              </p>

              <ul className="space-y-4 mb-10">
                {COMPARISON_DATA.legacy.points.map((point, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-400 font-medium group-hover:text-gray-600 transition-colors text-base">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 opacity-40" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Background Decoration */}
            <div className="absolute -bottom-16 -right-16 text-[10rem] font-black text-gray-100/50 select-none group-hover:text-red-500/5 transition-colors">
              X
            </div>
          </motion.div>

          {/* Wipfin System Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-[3rem] bg-[#05105A] border border-white/10 p-6 md:p-12 overflow-hidden transition-all duration-700 hover:shadow-[0_50px_100px_rgba(5,16,90,0.3)]"
          >
            {/* Dynamic Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute top-[-20%] right-[-20%] w-80 h-80 bg-blue-500/10 rounded-full blur-[80px] animate-pulse" />

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest block mb-2">{COMPARISON_DATA.wipfin.subtitle}</span>
                  <h3 className="text-2xl md:text-3xl font-black text-white tracking-tighter uppercase italic">{COMPARISON_DATA.wipfin.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center text-white border border-blue-400/30 shadow-[0_0_30px_rgba(59,130,246,0.4)] group-hover:scale-110 transition-transform">
                  <Check className="w-6 h-6" />
                </div>
              </div>

              <p className="text-lg md:text-xl text-blue-100/50 font-light leading-relaxed mb-10 border-l-2 border-blue-500/30 pl-6">
                {COMPARISON_DATA.wipfin.description}
              </p>

              <ul className="space-y-4 mb-10">
                {COMPARISON_DATA.wipfin.points.map((point, i) => (
                  <li key={i} className="flex items-center gap-3 text-blue-100/60 font-bold group-hover:text-white transition-colors text-base">
                    <Zap className="w-3.5 h-3.5 text-blue-400 group-hover:animate-pulse" />
                    {point}
                  </li>
                ))}
              </ul>

              {/* Micro Metrics for Wipfin */}
              <div className="grid grid-cols-2 gap-4 pt-10 border-t border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <Activity className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[7px] font-black text-blue-400 uppercase tracking-widest">Efficiency</p>
                    <p className="text-[13px] font-black text-white">+850%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <Lock className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[7px] font-black text-blue-400 uppercase tracking-widest">Security</p>
                    <p className="text-[13px] font-black text-white">Quantum-Ready</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute -bottom-16 -right-8 text-[10rem] font-black text-white/5 select-none group-hover:text-blue-500/10 transition-colors">
              W
            </div>
          </motion.div>

        </div>

        {/* Global Network Visual Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-6 md:p-10 rounded-[2.5rem] bg-[#05105A] border border-white/10 overflow-hidden relative"
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <Globe className="w-[400px] h-[400px] absolute -right-20 -top-20 text-white animate-spin-slow" />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-4xl text-center md:text-left">
              <h4 className="text-base md:text-lg font-bold text-white mb-3 tracking-wide uppercase leading-relaxed opacity-90">
                THE SOVEREIGN BRIDGE — WIPFIN'S TRANSITION ENGINE MIGRATES YOUR ENTIRE FINANCE INFRASTRUCTURE AUTONOMOUSLY. ZERO DOWNTIME. ZERO DATA LOSS. <span className="text-blue-400">100% CONTINUITY.</span>
              </h4>
            </div>
            <button className="px-8 py-4 rounded-xl border border-white/30 text-white font-medium hover:bg-white hover:text-[#05105A] transition-all flex items-center gap-2.5 whitespace-nowrap text-base">
              Upgrade Your Stack ↗
            </button>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
