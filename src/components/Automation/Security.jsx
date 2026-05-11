"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Lock, Eye, FileSearch, UserCheck } from "lucide-react";
import data from "@/data/Automation/Security.json";

const iconMap = {
  ShieldCheck,
  Lock,
  Eye,
  FileSearch,
  UserCheck
};

const Security = () => {
  return (
    <section className="py-20 md:py-24 bg-[#05105A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-400 font-black tracking-[0.4em] uppercase text-[9px] mb-4 block">{data.badge}</span>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase italic mb-6">
              Secure & <br /> 
              <span className="text-blue-500 non-italic">Enterprise-Ready</span>
            </h2>
            <p className="text-lg text-blue-100/70 font-light mb-8 leading-relaxed">
              {data.content}
            </p>
          </motion.div>

          <div className="grid gap-3">
            {data.highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-white font-bold text-[11px] uppercase tracking-widest italic">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;
