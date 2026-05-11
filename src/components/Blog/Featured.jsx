"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Tag, ArrowRight } from "lucide-react";
import data from "@/data/Blog/Featured.json";

const Featured = () => {
  return (
    <section className="py-20 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic">
            {data.title}
          </h2>
          <div className="h-px flex-1 bg-gray-100 mx-10 hidden md:block" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group overflow-hidden rounded-[3rem] bg-[#05105A]"
        >
          {/* Background Decorative Element */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/20 to-transparent pointer-events-none" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-10 p-8 md:p-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-4 mb-8">
                <span className="px-4 py-1.5 rounded-full bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest">
                  {data.featured.category}
                </span>
                <div className="flex items-center gap-4 text-blue-100/40 text-[10px] font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-2"><Calendar className="w-3 h-3" /> {data.featured.date}</span>
                  <span className="flex items-center gap-2"><Clock className="w-3 h-3" /> {data.featured.readTime}</span>
                </div>
              </div>

              <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase italic mb-8 group-hover:text-blue-400 transition-colors">
                {data.featured.title}
              </h3>
              <p className="text-blue-100/60 font-light text-lg mb-10 leading-relaxed italic max-w-xl">
                {data.featured.description}
              </p>

              <button className="inline-flex items-center gap-4 text-white font-black text-[10px] uppercase tracking-[0.3em] group/btn">
                {data.featured.cta}
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:bg-white group-hover/btn:text-[#05105A] transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            </div>

            <div className="order-1 lg:order-2 aspect-[4/3] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 relative">
               {/* Image Placeholder with abstract design */}
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
               </div>
               <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Featured;
