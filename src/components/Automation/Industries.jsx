"use client";

import { motion } from "framer-motion";
import { 
  Laptop, ShoppingBag, HeartPulse, Truck, 
  Building2, Factory, Briefcase, Rocket 
} from "lucide-react";
import data from "@/data/Automation/Industries.json";

const iconMap = {
  Laptop,
  ShoppingBag,
  HeartPulse,
  Truck,
  Building2,
  Factory,
  Briefcase,
  Rocket
};

const Industries = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">{data.badge}</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-[1] tracking-tighter uppercase italic">
            Automation Across <br /> 
            <span className="text-blue-600 non-italic">Industries</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data.items.map((item, i) => {
            const Icon = iconMap[item.icon] || Rocket;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group p-6 rounded-[2rem] bg-gray-50 border border-gray-100 hover:bg-white hover:border-blue-500 hover:shadow-2xl transition-all duration-500 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-lg flex items-center justify-center text-blue-600 mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-[9px] font-black text-[#05105A] uppercase tracking-widest italic group-hover:text-blue-600 transition-colors">
                  {item.name}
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
