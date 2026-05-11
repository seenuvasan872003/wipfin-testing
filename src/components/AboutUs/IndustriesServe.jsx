"use client";

import React from "react";
import { SectionHeader } from "./SectionHeader";

const IndustriesServe = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Industries We Support" subtitle="Industries We Serve" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "SaaS & Technology", "Healthcare", "E-Commerce", "Manufacturing",
            "Logistics", "Financial Services", "Retail", "Professional Services"
          ].map((ind, i) => (
            <div key={i} className="bg-gray-50 p-8 rounded-[2rem] text-center border border-gray-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all group">
              <p className="text-[#05105A] font-black uppercase italic tracking-tighter group-hover:text-blue-600 transition-colors">{ind}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesServe;
