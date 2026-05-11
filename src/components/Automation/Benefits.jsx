"use client";

import { motion } from "framer-motion";
import { 
  Clock, Target, Zap, ShieldCheck, 
  TrendingDown, Eye, Maximize, BarChart 
} from "lucide-react";
import data from "@/data/Automation/Benefits.json";

const iconMap = {
  Clock,
  Target,
  Zap,
  ShieldCheck,
  TrendingDown,
  Eye,
  Maximize,
  BarChart
};

const Benefits = () => {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">{data.badge}</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-[1] tracking-tighter uppercase italic">
            Why <span className="text-blue-600 non-italic">Automation</span> Matters
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.highlights.map((item, i) => {
            const Icon = iconMap[item.icon] || Zap;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group p-6 rounded-[2rem] bg-gray-50 border border-gray-100 hover:bg-white hover:border-blue-500 hover:shadow-[0_30px_60px_rgba(5,16,90,0.06)] transition-all duration-500"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-[13px] font-black text-[#05105A] uppercase tracking-tight italic group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
