"use client";

import React from "react";

const Achievements = () => {
  return (
    <section className="py-24 bg-[#05105A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
          {[
            { label: "Global Clients", value: "500+" },
            { label: "Operational Accuracy", value: "99.9%" },
            { label: "Industry Expertise", value: "10+ Years" },
            { label: "Active Markets", value: "40+" },
            { label: "Transactions Processed", value: "Millions" }
          ].map((m, i) => (
            <div key={i} className="text-center p-8 rounded-[2rem] bg-white/5 border border-white/10">
              <p className="text-4xl font-black mb-2 italic text-blue-400">{m.value}</p>
              <p className="text-[10px] font-black uppercase text-blue-100/40 tracking-[0.2em] leading-tight">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
