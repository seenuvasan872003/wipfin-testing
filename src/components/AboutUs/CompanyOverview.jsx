"use client";

import React from "react";
import { motion } from "framer-motion";

const CompanyOverview = () => {
  return (
    <section className="py-24 md:py-40 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Image Grid Section (Editorial Style) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80" 
                  className="w-full h-full object-cover"
                  alt="WIPFIN Team"
                />
              </div>
              <div className="aspect-square rounded-[2rem] bg-[#05105A] p-8 flex flex-col justify-end text-white shadow-2xl">
                 <p className="text-4xl font-black mb-1 italic tracking-tighter">10+</p>
                 <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Years of Experience</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pt-20 space-y-6"
            >
              <div className="aspect-[3/5] rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80" 
                  className="w-full h-full object-cover"
                  alt="Operational Excellence"
                />
              </div>
              <div className="p-8 rounded-[2rem] bg-gray-50 border border-gray-100">
                 <p className="text-[#05105A] font-black text-sm uppercase italic mb-2 tracking-tight">Global Presence</p>
                 <p className="text-gray-400 text-xs font-light leading-snug">US | India | Philippines</p>
              </div>
            </motion.div>
          </div>

          {/* Text Content Section */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 pt-10"
          >
            <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[10px] mb-8 block">Institutional Profile</span>
            <h2 className="text-5xl md:text-7xl font-black text-[#05105A] mb-12 tracking-tighter uppercase italic leading-[0.85]">
              Purely <br />
              <span className="text-blue-600 non-italic">Financial</span> <br />
              Intelligence
            </h2>
            <div className="space-y-10 text-gray-500 font-light leading-relaxed text-xl border-l-4 border-blue-600/10 pl-10">
              <p>WIPFIN is a leading finance and accounting business process services company focused on delivering transformational financial outcomes for global enterprises.</p>
              <p>Our expertise spans the complete finance lifecycle—from procure-to-pay and order-to-cash to record-to-report and financial compliance.</p>
              <p>By combining experienced professionals, AI-powered automation, and process intelligence, we help organizations operate more efficiently.</p>
            </div>
            
            <div className="mt-16 flex items-center gap-8">
               <div className="w-px h-24 bg-gray-100" />
               <div className="space-y-2">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Founded Objective</p>
                  <p className="text-[#05105A] font-bold text-lg italic tracking-tight">Eliminating F&A Inefficiencies</p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CompanyOverview;
