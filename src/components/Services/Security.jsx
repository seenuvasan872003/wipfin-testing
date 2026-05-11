"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Lock, FileCheck, Eye } from "lucide-react";
import data from "@/data/Service/Security.json";

const Security = () => {
  return (
    <section className="py-24 md:py-32 bg-[#05105A] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-96 h-96 border-[60px] border-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border-[60px] border-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-400 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">{data.badge}</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tighter uppercase italic mb-8">
              Enterprise-Grade <br /> 
              <span className="text-blue-500 non-italic">Compliance</span> & <br /> Security
            </h2>
            <p className="text-xl text-blue-100/60 font-light leading-relaxed mb-12">
              {data.description}
            </p>

            <div className="space-y-4">
              {data.highlights.map((text, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="font-bold uppercase tracking-tight italic">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="aspect-square bg-gradient-to-br from-blue-600 to-indigo-900 rounded-[3rem] p-1 shadow-2xl overflow-hidden group">
                <div className="w-full h-full bg-[#05105A] rounded-[2.8rem] p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                   <Lock className="w-24 h-24 text-blue-500 mb-8 animate-pulse" />
                   <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-4">Fortified Node</h3>
                   <p className="text-blue-100/40 text-sm font-light uppercase tracking-widest max-w-xs">
                     Encrypted financial architecture cleared for multi-jurisdictional execution.
                   </p>
                </div>
             </div>
             
             {/* Floating badged */}
             <div className="absolute -top-10 -right-10 p-6 bg-blue-500 rounded-3xl shadow-2xl rotate-12 hidden md:block">
                <FileCheck className="w-10 h-10 text-white" />
             </div>
             <div className="absolute -bottom-10 -left-10 p-6 bg-white rounded-3xl shadow-2xl -rotate-12 hidden md:block">
                <Eye className="w-10 h-10 text-[#05105A]" />
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Security;
