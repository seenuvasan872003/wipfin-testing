"use client";

import { motion } from "framer-motion";
import { Link2 } from "lucide-react";
import data from "@/data/Service/Integrations.json";

const Integrations = () => {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">{data.badge}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic mb-8">
            {data.title.split('with')[0]} <br /> 
            <span className="text-blue-600 non-italic">with {data.title.split('with')[1]}</span>
          </h2>
          <p className="text-xl text-gray-500 font-light leading-relaxed mb-16">
            {data.description}
          </p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {data.platforms.map((platform, idx) => (
              <motion.div
                key={platform}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="px-8 py-5 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-500 hover:bg-white hover:shadow-xl transition-all duration-300 flex items-center gap-3 group"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500 group-hover:scale-150 transition-transform" />
                <span className="text-sm font-black text-[#05105A] uppercase tracking-tighter italic">{platform}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 flex items-center justify-center gap-4 text-blue-600 font-black text-[10px] uppercase tracking-widest cursor-pointer hover:gap-6 transition-all">
            <Link2 className="w-4 h-4" /> Explore Full Integration Library
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Integrations;
