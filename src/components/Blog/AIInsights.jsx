"use client";

import { motion } from "framer-motion";
import { Brain, ArrowRight } from "lucide-react";
import data from "@/data/Blog/AIInsights.json";

const AIInsights = () => {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-8">
              <Brain className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic mb-8">
              {data.title}
            </h2>
            <p className="text-gray-500 font-light text-lg leading-relaxed italic mb-12">
              {data.content}
            </p>
          </motion.div>

          <div className="space-y-4">
            {data.suggested.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 rounded-2xl border border-gray-100 hover:border-blue-500 hover:shadow-xl transition-all cursor-pointer flex items-center justify-between"
              >
                <span className="text-[#05105A] font-black text-xs uppercase tracking-widest italic group-hover:text-blue-600 transition-colors">
                  {item}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIInsights;
