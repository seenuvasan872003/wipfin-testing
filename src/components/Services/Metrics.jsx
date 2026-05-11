"use client";

import { motion } from "framer-motion";
import data from "@/data/Service/Metrics.json";

const Metrics = () => {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">{data.badge}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic">
            Delivering <span className="text-blue-600 non-italic">Measurable</span> Outcomes
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {data.items.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center group"
            >
              <div className="text-4xl md:text-5xl font-black text-[#05105A] mb-4 tracking-tighter uppercase italic group-hover:text-blue-600 transition-colors duration-500">
                {metric.value}
              </div>
              <div className="h-1 w-12 bg-blue-500 mx-auto mb-4 group-hover:w-20 transition-all duration-500" />
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-gray-600 transition-colors">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
