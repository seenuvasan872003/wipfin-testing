"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import data from "@/data/Service/Hero.json";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#05105A]">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8">
              {data.badge}
            </span>
            
            <h1 className="text-2xl md:text-4xl lg:text-6xl font-black text-white mb-8 tracking-tighter leading-[0.9] uppercase italic">
              {data.title.split('Built')[0]} <br /> 
              <span className="text-blue-500 non-italic">Operations</span> Built {data.title.split('Built')[1]}
            </h1>

            <p className="text-xl md:text-2xl text-blue-100/70 font-light max-w-2xl mb-12 leading-relaxed border-l-4 border-blue-600/30 pl-8">
              {data.subheading}
            </p>

            <div className="flex flex-wrap gap-6">
              <Link 
                href="#core-services"
                className="group px-10 py-5 rounded-2xl bg-blue-500 text-white font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/20 flex items-center gap-3"
              >
                {data.ctaPrimary} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group px-10 py-5 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-3 backdrop-blur-md">
                {data.ctaSecondary} <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Side Decorative Element */}
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[30vw] h-[60vh] opacity-20">
        <div className="relative w-full h-full">
           <div className="absolute inset-0 border-[40px] border-blue-500/20 rounded-full scale-150 animate-pulse" />
           <div className="absolute inset-20 border-[20px] border-blue-400/10 rounded-full scale-125" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
