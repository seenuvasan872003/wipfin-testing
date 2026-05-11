"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Globe, Layers, Users, Lock, Zap } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const Differentiation = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Why Businesses Choose WIPFIN" subtitle="What Makes Us Different" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <Cpu />, title: "AI-Driven Automation", desc: "Intelligent workflows that reduce manual effort and increase operational speed." },
            { icon: <Globe />, title: "Global Delivery Model", desc: "24/7 support through delivery centers in multiple regions." },
            { icon: <Layers />, title: "Platform Agnostic", desc: "We work on your existing ERP, accounting, and finance systems." },
            { icon: <Users />, title: "Deep Industry Expertise", desc: "Highly experienced finance professionals with 10+ years of expertise." },
            { icon: <Lock />, title: "Enterprise Security", desc: "SSAE 18 and ISAE 3402 Type 2 compliant operations." },
            { icon: <Zap />, title: "Scalable Operations", desc: "Solutions designed for startups, mid-sized businesses, and enterprises." }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-inner">
                {item.icon}
              </div>
              <h4 className="text-xl font-black text-[#05105A] mb-4 uppercase italic">{item.title}</h4>
              <p className="text-gray-500 text-sm font-light leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentiation;
