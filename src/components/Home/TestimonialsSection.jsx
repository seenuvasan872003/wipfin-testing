"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import testimonials from "@/data/Home/testimonials.json";

export default function TestimonialsSection() {
  // Duplicate testimonials for seamless infinite scroll
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-12 md:py-24 bg-gray-50 relative overflow-hidden">
      <div className="relative z-10 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">Testimonials // Wipfin</span>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black mb-4 leading-[0.85] tracking-tighter uppercase italic text-[#05105A]">
            Global <span className="text-blue-600 non-italic">Trust.</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee Container */}
      <div className="flex overflow-hidden group">
        <motion.div 
          className="flex gap-6 py-4 px-3"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {doubledTestimonials.map((item, idx) => (
            <div
              key={idx}
              className="relative w-[300px] md:w-[400px] p-8 rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 text-left flex flex-col shrink-0"
            >
              {/* Subtle Quote Icon */}
              <div className="absolute top-6 right-8 opacity-[0.05]">
                 <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 15.1046 21.017 14V9C21.017 7.89543 20.1216 7 19.017 7H16.017C14.9124 7 14.017 7.89543 14.017 9V12M3.01702 21L3.01702 18C3.01702 16.8954 3.91245 16 5.01702 16H8.01702C9.12159 16 10.017 15.1046 10.017 14V9C10.017 7.89543 9.12159 7 8.01702 7H5.01702C3.91245 7 3.01702 7.89543 3.01702 9V12" />
                 </svg>
              </div>

              <div className="flex gap-1 mb-4 text-blue-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" className="w-3 h-3" />
                ))}
              </div>
              
              <p className="text-[14px] md:text-base text-[#05105A] font-medium leading-relaxed mb-8 italic flex-1">
                "{item.quote}"
              </p>
              
              <div className="flex items-center gap-3 pt-6 border-t border-gray-50">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-black text-blue-600 text-[10px]">
                  {item.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-black text-[#05105A] text-[11px] uppercase tracking-tighter">{item.author}</p>
                  <p className="text-gray-400 font-bold text-[8px] tracking-[0.2em] uppercase">{item.company}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
