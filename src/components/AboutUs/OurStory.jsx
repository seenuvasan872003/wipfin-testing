"use client";

import React from "react";
import { History } from "lucide-react";

const OurStory = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-6xl font-black text-[#05105A] mb-10 tracking-tighter uppercase italic leading-none">Our Journey</h2>
            <div className="space-y-6 text-gray-500 font-light leading-relaxed text-lg">
              <p>WIPFIN was founded with a clear objective: to eliminate inefficiencies in finance and accounting operations through intelligent automation and operational excellence.</p>
              <p>Over the years, we have evolved into a trusted global partner for organizations seeking scalable finance transformation solutions. Our approach blends human expertise with cutting-edge technologies to create smarter, faster, and more resilient finance ecosystems.</p>
              <p>Today, WIPFIN supports businesses across multiple industries with secure, compliant, and future-ready financial operations.</p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-gray-50 rounded-[3rem] p-12 border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full blur-2xl" />
              <History className="w-12 h-12 text-blue-600 mb-8" />
              <div className="space-y-8 relative">
                 {[
                   { year: "Founded", desc: "Clear objective to eliminate F&A inefficiencies." },
                   { year: "Evolution", desc: "Global expansion into trusted transformation partner." },
                   { year: "Today", desc: "Supporting multiple industries with secure operations." }
                 ].map((item, i) => (
                   <div key={i} className="flex gap-6">
                      <div className="text-blue-600 font-black text-sm pt-1 uppercase italic tracking-widest">{item.year}</div>
                      <p className="text-sm text-gray-500 leading-snug">{item.desc}</p>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
