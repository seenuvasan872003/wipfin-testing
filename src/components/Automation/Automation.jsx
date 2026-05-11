"use client";

import FAQ from "@/components/Shared/FAQ";
import CTA from "@/components/Shared/CTA";
import { motion } from "framer-motion";
import automationData from "@/data/Automation/automation.json";
import { Activity, Fingerprint, Database, Zap, ArrowRight, ShieldCheck, Cpu, Network, Workflow } from "lucide-react";

export default function Automation() {
  return (
    <main className="min-h-screen bg-white selection:bg-blue-600 selection:text-white">
      
      {/* Dynamic Hero: High-Intensity Visuals */}
      <section className="relative pt-24 pb-16 bg-[#05105A] overflow-hidden text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover mix-blend-overlay opacity-30"
            alt="Automation Meta"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#05105A] via-transparent to-[#05105A]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 mb-6 font-bold text-[9px] text-blue-400 tracking-[0.4em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                {automationData.hero.version}
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter leading-none">
                {automationData.hero.title.split(' ').map((word, i) => word === 'Automation.' ? <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white italic">{word}</span> : word + ' ')}
              </h1>
              <p className="text-lg md:text-xl text-blue-100/60 font-light leading-relaxed max-w-xl">
                {automationData.hero.description}
              </p>
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="relative hidden lg:block"
            >
               <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-[100px] animate-pulse" />
               <div className="relative p-8 md:p-10 rounded-[3rem] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-2xl">
                  <div className="grid grid-cols-2 gap-4 md:gap-5">
                     {automationData.hero.stats.map((s, i) => (
                       <div key={i} className="p-5 rounded-[2rem] bg-white/5 border border-white/5">
                          <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">{s.label}</p>
                          <p className="text-2xl font-black text-white">{s.value}</p>
                       </div>
                     ))}
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: The Architecture Stack */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-20">
             <span className="text-blue-600 font-black tracking-[0.3em] uppercase text-[9px] mb-3 block">{automationData.mechanism.subtitle}</span>
             <h2 className="text-3xl md:text-5xl font-black text-[#05105A] tracking-tighter leading-none">{automationData.mechanism.title}</h2>
          </div>

          <div className="group relative max-w-4xl mx-auto p-1 bg-gradient-to-br from-gray-100 to-gray-200 rounded-[3rem]">
             <div className="bg-white rounded-[2.9rem] overflow-hidden divide-y divide-gray-100">
                {automationData.mechanism.layers.map((layer, i) => {
                   const IconComponent = [Activity, Fingerprint, Database, Zap][i];
                   return (
                     <div key={i} className="flex flex-col md:flex-row items-center gap-6 md:gap-8 p-8 md:p-10 hover:bg-blue-50 transition-colors group/row">
                        <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 group-hover/row:bg-blue-600 transition-colors">
                           <IconComponent className="w-6 h-6 text-[#05105A] group-hover/row:text-white" />
                        </div>
                        <div className="text-center md:text-left flex-1">
                           <h4 className="text-lg font-black text-[#05105A] mb-1.5 tracking-tight">0{i+1}. {layer.title}</h4>
                           <p className="text-sm text-gray-500 font-light leading-relaxed">{layer.desc}</p>
                        </div>
                        <div className="hidden md:block opacity-0 group-hover/row:opacity-100 transition-opacity pr-4">
                           <ArrowRight className="w-5 h-5 text-blue-600" />
                        </div>
                      </div>
                   );
                })}
             </div>
          </div>
        </div>
      </section>

      {/* Logic Grid: Deep Capabilities */}
      <section className="py-24 bg-[#05105A] text-white rounded-t-[3rem] md:rounded-t-[4rem] -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 md:gap-20 items-center mb-24 md:mb-32">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-black mb-6 md:mb-8 tracking-tighter leading-tight">
                {automationData.clusters.title}
              </h2>
              <p className="text-base md:text-lg text-blue-100/60 font-light leading-relaxed mb-8 md:mb-10">
                {automationData.clusters.description}
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {automationData.clusters.features.map((text) => (
                  <div key={text} className="flex items-center gap-3 p-4 bg-white/5 rounded-[1.5rem] border border-white/10">
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                    <span className="font-bold text-[13px]">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-2 bg-white/5 rounded-[3.5rem] border border-white/10"
            >
              <div className="rounded-[3.3rem] overflow-hidden aspect-video">
                <img src={automationData.clusters.image} className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-1000" alt="Logic Core" />
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {automationData.capabilities.map((item, idx) => {
               const IconComponent = [Cpu, Network, Workflow][idx];
               return (
                 <div key={idx} className="p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white hover:text-[#05105A] transition-all group">
                   <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-[#05105A] transition-colors">
                     <IconComponent className="w-6 h-6 text-white" />
                   </div>
                   <h3 className="text-xl md:text-2xl font-black mb-4 tracking-tighter transition-colors">{item.title}</h3>
                   <p className="text-sm md:text-base text-blue-100/60 group-hover:text-gray-500 font-light leading-relaxed transition-colors">{item.desc}</p>
                 </div>
               );
            })}
          </div>
        </div>
      </section>

      <FAQ theme="white" />
      <CTA />
    </main>
  );
}
