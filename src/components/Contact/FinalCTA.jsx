"use client";

import React from "react";
import { ArrowRight, UserPlus } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#05105A]">
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Mesh Gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[#05105A]/40 backdrop-blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[4rem] p-12 md:p-20 shadow-2xl">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter uppercase italic leading-[0.9]">
            Ready to Modernize Your <br className="hidden md:block" /> Financial Operations?
          </h2>
          <p className="text-xl text-blue-100/50 max-w-2xl mx-auto mb-12 font-light leading-relaxed border-l-2 border-blue-500/30 pl-6 text-left md:text-center">
            Partner with WIPFIN to automate workflows, improve reporting accuracy, and scale with confidence.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-10 py-5 bg-blue-600 text-white rounded-xl font-black text-lg hover:bg-blue-500 transition-all shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:scale-105 active:scale-95 uppercase flex items-center gap-3 group">
              Get Started Today <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-xl font-black text-lg hover:bg-white/10 transition-all backdrop-blur-md uppercase flex items-center gap-3 group">
              Book a Free Demo <UserPlus className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
