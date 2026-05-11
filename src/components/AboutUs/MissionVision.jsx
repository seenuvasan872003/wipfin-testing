"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

const MissionVision = () => {
  return (
    <section className="py-24 md:py-32 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div 
            whileHover={{ y: -15 }}
            className="bg-white p-14 rounded-[4rem] border border-gray-100 shadow-[0_30px_60px_rgba(0,0,0,0.05)] group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-blue-600/10 transition-colors" />
            <div className="w-20 h-20 rounded-[2rem] bg-blue-600 text-white flex items-center justify-center mb-10 shadow-2xl group-hover:rotate-12 transition-all">
              <Target className="w-10 h-10" />
            </div>
            <h3 className="text-4xl font-black text-[#05105A] mb-8 uppercase italic tracking-tighter">Our Mission</h3>
            <p className="text-gray-500 text-2xl font-light leading-relaxed italic border-l-4 border-blue-600/20 pl-10">
              “To empower businesses with intelligent financial operations that drive efficiency, compliance, growth, and long-term success.”
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -15 }}
            className="bg-[#05105A] p-14 rounded-[4rem] text-white shadow-[0_40px_80px_rgba(5,16,90,0.25)] group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-white/10 transition-colors" />
            <div className="w-20 h-20 rounded-[2rem] bg-blue-500 text-white flex items-center justify-center mb-10 shadow-2xl group-hover:-rotate-12 transition-all">
              <Eye className="w-10 h-10" />
            </div>
            <h3 className="text-4xl font-black mb-8 uppercase italic tracking-tighter">Our Vision</h3>
            <p className="text-blue-100/40 text-2xl font-light leading-relaxed italic border-l-4 border-blue-500/30 pl-10">
              “To become the world’s most trusted AI-enabled finance operations partner for modern enterprises.”
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
