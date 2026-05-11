"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import data from "@/data/Blog/Trending.json";

const Trending = () => {
  return (
    <section className="py-20 bg-[#05105A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center gap-4 mb-12 justify-center">
          <TrendingUp className="text-blue-500 w-6 h-6" />
          <h2 className="text-2xl md:text-4xl font-black text-white tracking-tighter uppercase italic">
            {data.title}
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {data.topics.map((topic, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all cursor-default group"
            >
              <span className="text-blue-100/60 font-black text-[10px] uppercase tracking-widest group-hover:text-white transition-colors">
                {topic}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trending;
