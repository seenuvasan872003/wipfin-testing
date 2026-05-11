"use client";

import { motion } from "framer-motion";
import { 
  Laptop, HeartPulse, ShoppingBag, Factory, 
  Truck, Building2, Briefcase, Rocket 
} from "lucide-react";
import data from "@/data/Service/Industries.json";

const iconMap = {
  Laptop,
  HeartPulse,
  ShoppingBag,
  Factory,
  Truck,
  Building2,
  Briefcase,
  Rocket
};

const Industries = () => {
  return (
    <section className="py-24 md:py-32 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">{data.badge}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic">
            Solutions for <span className="text-blue-600 non-italic">Every</span> Industry
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {data.items.map((industry, idx) => {
            const Icon = iconMap[industry.icon];
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group p-8 md:p-12 rounded-[2.5rem] bg-white border border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-500 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 mx-auto group-hover:bg-[#05105A] group-hover:text-white transition-all duration-500">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-black text-[#05105A] uppercase tracking-tighter italic group-hover:text-blue-600 transition-colors">
                  {industry.name}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
