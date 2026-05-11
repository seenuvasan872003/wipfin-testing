"use client";

import React from "react";
import { Rocket, Mail } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="py-24 bg-[#05105A] relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[5rem] p-16 md:p-32 shadow-2xl relative">
          <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase italic leading-[0.9]">
            Ready to Modernize Your <br/> Finance Operations?
          </h2>
          <p className="text-xl text-blue-100/50 max-w-2xl mx-auto mb-12 font-light leading-relaxed italic border-l-2 border-blue-500/30 pl-8 text-left md:text-center">
            Partner with WIPFIN to streamline financial workflows, improve compliance, and accelerate business growth.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-12 py-6 bg-white text-[#05105A] rounded-2xl font-black text-xl hover:bg-blue-50 transition-all shadow-[0_30px_60px_rgba(0,0,0,0.3)] hover:scale-105 active:scale-95 uppercase flex items-center gap-3">
               Schedule a Demo <Rocket className="w-6 h-6 text-blue-600" />
            </button>
            <button className="px-12 py-6 bg-transparent border-2 border-white/20 text-white rounded-2xl font-black text-xl hover:bg-white/10 transition-all backdrop-blur-md uppercase flex items-center gap-3">
               Contact Our Team <Mail className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
