"use client";

import { motion } from "framer-motion";
import { Newspaper, ChevronRight } from "lucide-react";
import data from "@/data/Blog/IndustryNews.json";

const IndustryNews = () => {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-4 text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-4">
               <Newspaper className="w-4 h-4" />
               {data.title}
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic">
              Industry <span className="text-blue-600 non-italic">& Tech</span> Updates
            </h2>
          </div>
          <p className="text-gray-500 font-light text-base max-w-sm italic">
            {data.content}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.topics.map((topic, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex items-center justify-between p-6 rounded-2xl bg-gray-50 hover:bg-[#05105A] hover:shadow-xl transition-all duration-500 cursor-default"
            >
              <span className="text-[#05105A] group-hover:text-white font-black text-[11px] uppercase tracking-widest italic transition-colors">
                {topic}
              </span>
              <div className="w-8 h-8 rounded-full border border-gray-200 group-hover:border-blue-500 flex items-center justify-center group-hover:text-blue-400 transition-all">
                <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryNews;
