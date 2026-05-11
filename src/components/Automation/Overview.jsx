"use client";

import { motion } from "framer-motion";
import data from "@/data/Automation/Overview.json";

const Overview = () => {
  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 rounded-full -z-10 blur-3xl opacity-60" />
            <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">{data.badge}</span>
            <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-[1] tracking-tighter uppercase italic mb-6">
              Intelligent <br /> 
              <span className="text-blue-600 non-italic">Automation</span> Built <br /> 
              for Finance
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {data.content.map((paragraph, i) => (
              <p key={i} className={`${i === 0 ? 'text-lg text-gray-600 font-medium' : 'text-gray-500 font-light text-sm'} leading-relaxed`}>
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Overview;
