"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingCart, Banknote, LineChart, TrendingUp, ShieldCheck, 
  X, Check, ArrowRight, Zap, Database, Clock 
} from "lucide-react";
import services from "@/data/Service/services.json";

const iconMap = {
  ShoppingCart,
  Banknote,
  LineChart,
  TrendingUp,
  ShieldCheck
};

const CoreGrid = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="core-services" className="py-24 md:py-32 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">Service Spectrum // Enterprise Solutions</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic">
            Core Service <span className="text-blue-600 non-italic">Architecture</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Zap;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedService(service)}
                className="group bg-white p-10 rounded-[3rem] border border-gray-100 hover:border-blue-500 hover:shadow-[0_40px_80px_rgba(5,16,90,0.1)] transition-all duration-500 cursor-pointer relative overflow-hidden"
              >
                {/* Decorative background number */}
                <span className="absolute -right-4 -bottom-4 text-9xl font-black text-gray-50 opacity-50 group-hover:text-blue-50 group-hover:scale-110 transition-all duration-700">
                  0{idx + 1}
                </span>

                {/* Service Image Header */}
                <div className="relative h-48 mb-8 rounded-[2rem] overflow-hidden border border-gray-100">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05105A]/40 to-transparent" />
                  <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-tr ${service.color} text-white flex items-center justify-center shadow-xl backdrop-blur-md`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                <h3 className="text-2xl font-black text-[#05105A] mb-4 tracking-tighter uppercase italic group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-500 font-light leading-relaxed mb-8 text-sm group-hover:text-gray-600 transition-colors">
                  {service.description}
                </p>

                <div className="flex items-center gap-3 text-blue-600 font-black text-[10px] uppercase tracking-widest group-hover:gap-5 transition-all">
                  View Specifications <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-[#05105A]/90 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-full max-h-[85vh] md:h-auto"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-8 right-8 z-20 w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-[#05105A] hover:bg-red-500 hover:text-white transition-all shadow-xl"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Info */}
              <div className="md:w-1/2 p-10 md:p-16 overflow-y-auto">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${selectedService.color} text-white flex items-center justify-center mb-8`}>
                  {React.createElement(iconMap[selectedService.icon] || Zap, { className: "w-7 h-7" })}
                </div>
                
                <h3 className="text-3xl md:text-5xl font-black text-[#05105A] mb-4 tracking-tighter uppercase italic leading-tight">
                  {selectedService.title}
                </h3>
                
                <p className="text-gray-500 font-light leading-relaxed mb-10 text-lg">
                  {selectedService.description}
                </p>

                <div className="space-y-10">
                  <div>
                    <h4 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-6 border-b border-blue-100 pb-2 flex items-center gap-2">
                      <Zap className="w-3 h-3" /> Key Specifications
                    </h4>
                    <div className="grid gap-4">
                      {selectedService.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-4 group/item">
                          <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-blue-500 group-hover/item:bg-blue-500 group-hover/item:text-white transition-all">
                            <Check className="w-4 h-4" />
                          </div>
                          <span className="text-gray-700 font-bold text-sm tracking-tight">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-6 border-b border-blue-100 pb-2 flex items-center gap-2">
                      <Database className="w-3 h-3" /> Measurable Benefits
                    </h4>
                    <div className="grid gap-4">
                      {selectedService.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-4">
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                          <span className="text-gray-700 font-bold text-sm tracking-tight italic uppercase">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                   <button className="px-10 py-5 rounded-2xl bg-[#05105A] text-white font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all flex items-center gap-4">
                     Schedule Strategy Session <Clock className="w-4 h-4" />
                   </button>
                </div>
              </div>

              {/* Right Column: Visual */}
              <div className="hidden md:block md:w-1/2 relative">
                <img 
                  src={selectedService.image} 
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/10" />
                <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay" />
                
                {/* Floating Meta Info */}
                <div className="absolute bottom-12 left-12 right-12 p-8 bg-white/10 backdrop-blur-xl rounded-[2.5rem] border border-white/20 text-white shadow-2xl">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-3 opacity-60">Architecture Node // Active</p>
                   <p className="text-xl font-bold italic tracking-tighter leading-tight uppercase">
                     Redefining {selectedService.title.split('(')[0]} for the Autonomous Era.
                   </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CoreGrid;
