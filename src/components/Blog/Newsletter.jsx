"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import data from "@/data/Blog/Newsletter.json";

const Newsletter = () => {
  return (
    <section className="py-16 md:py-24 bg-[#05105A] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-16 h-16 rounded-3xl bg-blue-500/20 text-blue-400 flex items-center justify-center mx-auto mb-8 border border-blue-500/20">
            <Mail className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tighter uppercase italic mb-6">
            {data.title}
          </h2>
          <p className="text-blue-100/60 font-light text-lg mb-12 italic">
            {data.description}
          </p>

          <form className="max-w-md mx-auto flex gap-3 mb-6" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder={data.placeholder}
              className="flex-1 bg-white/5 border border-white/10 rounded-full py-4 px-8 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all backdrop-blur-sm"
              required
            />
            <button className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-all shadow-[0_15px_30px_rgba(37,99,235,0.3)] shrink-0">
              <Send className="w-5 h-5" />
            </button>
          </form>
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">
            {data.privacy}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
