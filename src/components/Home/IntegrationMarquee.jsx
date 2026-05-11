"use client";

import { motion } from "framer-motion";
import integrationsData from "@/data/Home/integrations.json";

const ITEMS = integrationsData.integrations;

export default function IntegrationMarquee() {
  return (
    <section className="py-24 bg-[#F8FAFC] overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-100 rounded-full blur-[100px] opacity-50" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-50 rounded-full blur-[120px] opacity-50" />

      <div className="max-w-7xl mx-auto px-6 mb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-600 font-bold tracking-[0.2em] uppercase text-[10px] mb-4 block">Connected Ecosystem</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#05105A] tracking-tighter uppercase mb-6">
            Trusted by Global <span className="text-blue-600">Enterprise</span> Leaders
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            WIPFIN integrates natively with your existing financial tech stack, ensuring seamless data flow across ERPs, banks, and payroll systems.
          </p>
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden flex flex-col gap-8">
        {/* Side Gradients for fading effect */}
        <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10" />

        {/* Row 1: Left to Right */}
        <div className="flex w-max pause-on-hover group">
          <div className="flex gap-8 px-4 animate-marquee-left">
            {[...ITEMS, ...ITEMS].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 px-8 py-5 bg-white border border-slate-200/60 rounded-[1.5rem] shrink-0 transition-all duration-500 hover:border-blue-500/30 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] group/card cursor-pointer"
              >
                <div className="w-10 h-10 flex items-center justify-center grayscale group-hover/card:grayscale-0 transition-all duration-500">
                  <img 
                    src={item.logo} 
                    alt={item.name} 
                    className="max-w-full max-h-full object-contain opacity-60 group-hover/card:opacity-100 transition-opacity"
                  />
                </div>
                <span className="font-bold text-slate-400 group-hover/card:text-[#05105A] transition-colors whitespace-nowrap uppercase tracking-tight text-sm">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="flex w-max ml-[-20%] pause-on-hover group">
          <div className="flex gap-8 px-4 animate-marquee-right">
            {[...ITEMS, ...ITEMS].reverse().map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 px-8 py-5 bg-white border border-slate-200/60 rounded-[1.5rem] shrink-0 transition-all duration-500 hover:border-blue-500/30 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] group/card cursor-pointer"
              >
                <div className="w-10 h-10 flex items-center justify-center grayscale group-hover/card:grayscale-0 transition-all duration-500">
                  <img 
                    src={item.logo} 
                    alt={item.name} 
                    className="max-w-full max-h-full object-contain opacity-60 group-hover/card:opacity-100 transition-opacity"
                  />
                </div>
                <span className="font-bold text-slate-400 group-hover/card:text-[#05105A] transition-colors whitespace-nowrap uppercase tracking-tight text-sm">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Counter/Metric */}
      <div className="mt-20 flex justify-center">
        <div className="px-6 py-3 rounded-full bg-blue-600/5 border border-blue-600/10 backdrop-blur-sm flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-700">
            500+ Secure Integrations Active
          </p>
        </div>
      </div>
    </section>
  );
}
