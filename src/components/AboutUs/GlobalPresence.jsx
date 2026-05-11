"use client";

import React from "react";

const GlobalPresence = () => {
  return (
    <section className="py-24 bg-[#05105A] text-white overflow-hidden relative">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.3),transparent_70%)]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <span className="text-blue-400 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">Global Presence</span>
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter uppercase italic leading-none">Serving Clients Worldwide</h2>
            <p className="text-blue-100/60 font-light text-lg leading-relaxed border-l-2 border-blue-500/30 pl-8">
              Our distributed global delivery infrastructure enables us to provide continuous support, faster turnaround times, and operational flexibility for clients across different time zones.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-6">
            {[
              { name: "United States", label: "Client Success & Operations", icon: "🇺🇸" },
              { name: "India", label: "Technology & Finance Delivery", icon: "🇮🇳" },
              { name: "Philippines", label: "Shared Services & Support", icon: "🇵🇭" }
            ].map((loc, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all text-center">
                <div className="text-4xl mb-4">{loc.icon}</div>
                <h4 className="font-black text-xl mb-2 italic tracking-tighter">{loc.name}</h4>
                <p className="text-[10px] font-black uppercase text-blue-400 tracking-widest">{loc.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalPresence;
