"use client";

import { motion } from "framer-motion";
import data from "@/data/Blog/PopularTags.json";

const PopularTags = () => {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10">
          <h2 className="text-xl font-black text-[#05105A] uppercase tracking-widest italic shrink-0">
            {data.title}
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {data.tags.map((tag, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="px-5 py-2 rounded-lg bg-gray-50 border border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:border-blue-500 hover:text-blue-600 transition-all cursor-pointer"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularTags;
