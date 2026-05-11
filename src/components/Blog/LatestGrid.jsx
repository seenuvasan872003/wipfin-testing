"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import data from "@/data/Blog/LatestGrid.json";

const LatestGrid = () => {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic">
            {data.title}
          </h2>
          <button className="text-blue-600 font-black text-[10px] uppercase tracking-[0.3em] hover:underline">
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.articles.map((article, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-3xl overflow-hidden bg-gray-100 mb-6 relative">
                 <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#05105A] text-[8px] font-black uppercase tracking-widest border border-gray-100 shadow-sm">
                      {article.category}
                    </span>
                 </div>
              </div>
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-xl font-black text-[#05105A] leading-tight tracking-tight uppercase italic mb-3 group-hover:text-blue-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 font-light text-sm leading-relaxed mb-6 line-clamp-2">
                    {article.description}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestGrid;
