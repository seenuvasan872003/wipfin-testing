"use client";

import { motion } from "framer-motion";
import data from "@/data/Blog/Categories.json";

const Categories = () => {
  return (
    <section className="py-20 md:py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic">
            {data.title}
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {data.categories.map((category, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="px-8 py-4 rounded-full bg-white border border-gray-100 text-[#05105A] font-black text-[10px] uppercase tracking-widest hover:border-blue-500 hover:text-blue-600 hover:shadow-xl transition-all"
            >
              {category}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
