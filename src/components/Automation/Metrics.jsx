"use client";

import { motion } from "framer-motion";
import data from "@/data/Automation/Metrics.json";

const Metrics = () => {
  return (
    <section className="py-16 md:py-24 bg-[#05105A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-400 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">{data.badge}</span>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-[1] tracking-tighter uppercase italic">
            Automation That <br /> 
            <span className="text-blue-500 non-italic">Delivers Results</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {data.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-black text-white italic mb-3 tracking-tighter">
                {item.value}
              </p>
              <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest leading-relaxed">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
