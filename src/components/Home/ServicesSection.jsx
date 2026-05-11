"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ShoppingCart,
  Banknote,
  LineChart,
  Briefcase,
  ShieldCheck,
  Users,
  TrendingUp,
  Shield,
  ArrowUpRight,
  ArrowRight
} from "lucide-react";
import servicesData from "@/data/Service/services.json";

const iconMap = {
  ShoppingCart,
  Banknote,
  LineChart,
  Briefcase,
  ShieldCheck,
  Users,
  TrendingUp,
  Shield
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-12 md:py-24 bg-white relative overflow-hidden">
      {/* Background Decor - Refined Mesh */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-50/50 blur-[140px] -z-0 opacity-60" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-indigo-50/30 blur-[120px] -z-0 opacity-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-12 md:mb-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[9px] font-black tracking-[0.4em] uppercase mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              Sovereign Capabilities
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-black text-[#05105A] leading-[0.85] tracking-tighter italic uppercase"
            >
              The Modern <br />
              <span className="text-blue-600 non-italic">Financial Stack.</span>
            </motion.h2>
          </div>
        </div>

        {/* Services Grid - Dynamic Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.icon];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="h-full"
              >
                <Link 
                  href={`/service/${service.id}`}
                  className="group relative flex flex-col bg-white p-6 md:p-8 rounded-[2.5rem] border border-gray-100 hover:border-blue-500/20 hover:shadow-[0_40px_80px_-20px_rgba(5,16,90,0.08)] transition-all duration-700 overflow-hidden h-full"
                >
                  {/* Top Bar: Icon and Arrow */}
                  <div className="flex justify-between items-center mb-10">
                     <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#05105A] group-hover:bg-[#05105A] group-hover:text-white transition-all duration-500 shadow-sm">
                       <IconComponent className="w-6 h-6" />
                     </div>
                     <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-500 shadow-sm">
                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors" />
                     </div>
                  </div>

                  {/* Bottom Section: Split Content and Image */}
                  <div className="flex flex-col sm:flex-row gap-6 items-center mt-auto">
                    {/* Left: Content */}
                    <div className="flex-1 text-left">
                      <h3 className="text-xl font-black text-[#05105A] mb-3 tracking-tighter group-hover:text-blue-600 transition-colors leading-tight uppercase italic">
                        {service.title}
                      </h3>
                      <p className="text-gray-400 text-[15px] font-light leading-relaxed mb-5">
                        {service.description}
                      </p>
                      <div className="flex items-center gap-2.5 text-[9px] font-black text-blue-600 tracking-[0.2em] uppercase italic opacity-0 group-hover:opacity-100 transition-all">
                         Initialize Node <ArrowUpRight className="w-2.5 h-2.5" />
                      </div>
                    </div>

                    {/* Right: Image */}
                    <div className="relative w-full sm:w-[160px] aspect-square rounded-[1.5rem] overflow-hidden shrink-0 shadow-2xl border border-gray-100 self-end">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05105A]/10 via-transparent to-transparent group-hover:opacity-0 transition-opacity duration-700" />
                      
                      {/* Floating Badge */}
                      <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    </div>
                  </div>

                  {/* Numeric Indicator */}
                  <span className="absolute -top-8 -right-8 text-[8rem] md:text-[12rem] font-black text-gray-100/10 group-hover:text-blue-500/5 transition-colors pointer-events-none -z-10 select-none">
                    {index + 1}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA for Services */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="mt-20 text-center"
        >
           <button className="px-10 py-5 rounded-xl bg-[#05105A] text-white font-black hover:bg-blue-600 transition-all shadow-2xl flex items-center gap-3 mx-auto group text-sm uppercase">
              EXPLORE THE ENGINE CATALOG <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
           </button>
        </motion.div>
      </div>
    </section>
  );
}
