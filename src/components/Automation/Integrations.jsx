"use client";

import { motion } from "framer-motion";
import data from "@/data/Automation/Integrations.json";

const Integrations = () => {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">{data.badge}</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-[1] tracking-tighter uppercase italic">
            Connected to Your <br /> 
            <span className="text-blue-600 non-italic">Existing Ecosystem</span>
          </h2>
          <p className="mt-6 text-gray-500 font-light max-w-xl mx-auto leading-relaxed text-sm">
            {data.content}
          </p>
        </div>

        <div className="relative">
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {data.platforms.map((platform, i) => (
              <motion.div
                key={platform}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="px-6 py-3 rounded-xl bg-gray-50 border border-gray-100 text-[#05105A] font-black text-[10px] uppercase tracking-widest hover:border-blue-500 hover:text-blue-600 hover:bg-white transition-all cursor-default"
              >
                {platform}
              </motion.div>
            ))}
          </div>
          
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              {data.note}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
