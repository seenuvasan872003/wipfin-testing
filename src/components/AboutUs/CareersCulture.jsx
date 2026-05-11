"use client";

import React from "react";
import { Briefcase } from "lucide-react";

const CareersCulture = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">Careers / Culture</span>
              <h2 className="text-4xl md:text-6xl font-black text-[#05105A] mb-8 tracking-tighter uppercase italic leading-none">Join Our Team</h2>
              <p className="text-gray-500 font-light text-xl leading-relaxed mb-10 border-l-2 border-blue-500/30 pl-8">
                We are building the future of intelligent finance operations. At WIPFIN, we foster innovation, collaboration, and continuous learning across global teams.
              </p>
              <button className="px-10 py-5 bg-[#05105A] text-white rounded-xl font-black text-lg hover:bg-blue-600 transition-all shadow-xl hover:scale-105 uppercase flex items-center gap-3 group">
                 Explore Careers <Briefcase className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
            <div className="relative">
               <div className="rounded-[4rem] overflow-hidden shadow-2xl rotate-3 scale-95 hover:rotate-0 hover:scale-100 transition-all duration-700 p-2 bg-white">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" className="w-full h-[400px] object-cover rounded-[3.5rem]" alt="WIPFIN Culture" />
               </div>
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl" />
            </div>
         </div>
      </div>
    </section>
  );
};

export default CareersCulture;
