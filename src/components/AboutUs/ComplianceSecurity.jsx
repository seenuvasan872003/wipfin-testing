"use client";

import React from "react";
import { Lock, ShieldCheck, Check } from "lucide-react";

const ComplianceSecurity = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#05105A] rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden shadow-[0_50px_100px_rgba(5,16,90,0.3)]">
          <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-blue-600/20 to-transparent" />
          <div className="relative z-10 max-w-3xl">
            <span className="text-blue-400 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">Security First</span>
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter uppercase italic leading-none">Enterprise-Grade Security & Compliance</h2>
            <p className="text-blue-100/60 font-light text-xl leading-relaxed mb-12">
              WIPFIN maintains rigorous operational and security standards to ensure the integrity, confidentiality, and reliability of financial data.
            </p>
            <div className="flex flex-wrap gap-8">
               {[
                 { icon: <Lock className="w-5 h-5" />, text: "SSAE 18 Certified" },
                 { icon: <ShieldCheck className="w-5 h-5" />, text: "ISAE 3402 Type 2 Certified" },
                 { icon: <Check className="w-5 h-5" />, text: "Audit-Ready Processes" }
               ].map((h, i) => (
                 <div key={i} className="flex items-center gap-3 text-sm font-black uppercase tracking-widest italic text-blue-100">
                    <div className="text-blue-400">{h.icon}</div> {h.text}
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceSecurity;
