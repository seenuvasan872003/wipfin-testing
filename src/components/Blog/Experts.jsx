"use client";

import { motion } from "framer-motion";
import { Users, CheckCircle2 } from "lucide-react";
import data from "@/data/Blog/Experts.json";

const Experts = () => {
  return (
    <section className="py-20 md:py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-8">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic mb-8">
              {data.title}
            </h2>
            <p className="text-gray-500 font-light text-lg leading-relaxed italic max-w-xl">
              {data.content}
            </p>
          </motion.div>

          <div className="grid gap-4">
            {data.highlights.map((highlight, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-6 p-6 rounded-2xl bg-white border border-gray-100 hover:border-blue-500 hover:shadow-xl transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-[#05105A] font-black text-xs uppercase tracking-[0.2em] italic">
                  {highlight}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experts;
