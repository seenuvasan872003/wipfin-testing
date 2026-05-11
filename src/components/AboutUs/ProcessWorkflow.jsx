"use client";

import React from "react";
import { Search, Settings, Cpu, Activity } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const ProcessWorkflow = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="How We Work" subtitle="Process / Workflow" />
        <div className="grid md:grid-cols-4 gap-8 relative">
          <div className="absolute top-1/2 left-0 w-full h-px bg-blue-600/10 hidden md:block" />
          {[
            { step: "01", title: "Discover", desc: "We analyze your current workflows and identify operational gaps.", icon: <Search /> },
            { step: "02", title: "Design", desc: "We build customized process strategies tailored to your business.", icon: <Settings /> },
            { step: "03", title: "Automate", desc: "We implement AI-enabled workflows and operational improvements.", icon: <Cpu /> },
            { step: "04", title: "Optimize", desc: "Continuous monitoring and optimization ensure long-term efficiency.", icon: <Activity /> }
          ].map((p, i) => (
            <div key={i} className="relative z-10 group">
              <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all h-full">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all">
                  {p.icon}
                </div>
                <div className="text-4xl font-black text-blue-600/10 absolute top-8 right-10 leading-none">{p.step}</div>
                <h4 className="text-2xl font-black text-[#05105A] mb-4 uppercase italic tracking-tighter">Step {i+1} – {p.title}</h4>
                <p className="text-gray-500 text-sm font-light leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessWorkflow;
