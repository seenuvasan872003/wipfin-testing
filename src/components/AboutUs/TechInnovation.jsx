"use client";

import React from "react";
import { Check } from "lucide-react";

const TechInnovation = () => {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/5 rounded-full blur-3xl" />
            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: "Manual Effort", value: "-60%", color: "text-emerald-500" },
                 { label: "Process Speed", value: "+300%", color: "text-blue-500" },
                 { label: "Accuracy", value: "99.9%", color: "text-indigo-500" },
                 { label: "Operational Cost", value: "-45%", color: "text-cyan-500" }
               ].map((stat, i) => (
                 <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl text-center relative z-10">
                    <p className={`text-3xl font-black mb-1 italic ${stat.color}`}>{stat.value}</p>
                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-none">{stat.label}</p>
                 </div>
               ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">Innovation at the Core</span>
            <h2 className="text-4xl md:text-6xl font-black text-[#05105A] mb-8 tracking-tighter uppercase italic leading-none">Technology & Innovation</h2>
            <div className="space-y-6 text-gray-500 font-light leading-relaxed text-lg mb-10">
              <p>Innovation drives every aspect of our operations. We continuously evaluate workflows, identify inefficiencies, and implement intelligent automation solutions that improve performance and accuracy.</p>
              <p>Our AI-enabled operational framework helps organizations:</p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-4">
              {["Reduce manual processing", "Improve reporting speed", "Enhance visibility", "Strengthen decision-making", "Scale operations efficiently"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechInnovation;
