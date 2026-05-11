"use client";

import React from "react";
import { SectionHeader } from "./SectionHeader";

const Leadership = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader title="Built by Finance & Technology Experts" subtitle="Leadership & Team" />
            <div className="space-y-6 text-gray-500 font-light leading-relaxed text-lg">
              <p>Our team consists of experienced finance leaders, accounting specialists, automation engineers, and operational experts committed to delivering measurable business outcomes.</p>
              <p>With decades of combined industry experience, our professionals understand the complexities of modern finance operations and deliver tailored solutions that create long-term value.</p>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {[
                "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80"
              ].map((src, i) => (
                <div key={i} className="rounded-[2.5rem] overflow-hidden shadow-2xl aspect-square border-2 border-gray-50 hover:scale-105 transition-transform duration-500">
                  <img src={src} className="w-full h-full object-cover" alt="Leadership Team" />
                </div>
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
