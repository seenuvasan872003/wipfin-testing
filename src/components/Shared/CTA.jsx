"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Globe, Zap, ShieldCheck } from "lucide-react";

export default function CTA({ theme = "dark" }) {
  const isWhite = theme === "white";

  return (
    <section className={`relative py-16 md:py-32 overflow-hidden transition-colors duration-700 ${isWhite ? "bg-white" : "bg-[#05105A]"}`}>
      
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] ${isWhite ? "bg-blue-600/5" : "bg-blue-500/10"} rounded-full blur-[180px] mix-blend-screen animate-pulse`} />
        
        {/* Subtle Tech Pattern */}
        <div className={`absolute inset-0 opacity-[0.03] ${isWhite ? "text-[#05105A]" : "text-white"}`} 
             style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
             
        {/* Rotating Rings Decor */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-current opacity-[0.02] rounded-full animate-spin-slow pointer-events-none ${isWhite ? "text-[#05105A]" : "text-white"}`} style={{ width: '120vw', height: '120vw' }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 text-center z-10 flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className={`inline-flex items-center gap-2.5 px-5 py-2 rounded-full border mb-10 ${isWhite ? "bg-blue-50 border-blue-100 text-blue-600" : "bg-white/5 border-white/10 text-blue-400"}`}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          <span className="text-[9px] font-black uppercase tracking-[0.4em]">Engine Readiness: 100%</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-3xl md:text-5xl lg:text-6xl font-black leading-[0.85] tracking-tighter uppercase italic text-balance mb-10 ${isWhite ? "text-[#05105A]" : "text-white"}`}
        >
          Ready to Transform <br />
          <span className={isWhite ? "text-blue-600" : "text-blue-500"}>Your Finance Operations?</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className={`text-lg md:text-xl font-light max-w-3xl mb-12 leading-relaxed ${isWhite ? "text-gray-400" : "text-blue-100/40"}`}
        >
          Join hundreds of global companies leveraging WIPFIN to streamline operations and drive growth.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
        >
          <Link href="/contact" className="px-12 py-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-base transition-all transform hover:scale-105 shadow-[0_30px_60px_-10px_rgba(37,99,235,0.4)] flex items-center justify-center gap-3 group">
            GET STARTED <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
          <button className={`px-12 py-5 rounded-xl font-black text-base border transition-all transform hover:scale-105 flex items-center justify-center gap-3 ${
            isWhite 
            ? "bg-[#05105A] hover:bg-blue-900 text-white border-[#05105A]" 
            : "bg-white/5 hover:bg-white/10 text-white border-white/10"
          }`}>
            SCHEDULE A DEMO
          </button>
        </motion.div>

        {/* Dynamic Trust Badges */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="mt-16 flex flex-wrap justify-center items-center gap-10 opacity-30 grayscale group-hover:grayscale-0 transition-all"
        >
           {[
             { label: "SOC2 COMPLIANT", icon: ShieldCheck },
             { label: "HIGH FREQUENCY", icon: Zap },
             { label: "GLOBAL CLOUD", icon: Globe }
           ].map((badge, i) => (
             <div key={i} className={`flex items-center gap-2.5 ${isWhite ? "text-[#05105A]" : "text-white"}`}>
                <badge.icon className="w-3.5 h-3.5" />
                <span className="text-[8px] font-black uppercase tracking-[0.3em]">{badge.label}</span>
             </div>
           ))}
        </motion.div>
      </div>

    </section>
  );
}
