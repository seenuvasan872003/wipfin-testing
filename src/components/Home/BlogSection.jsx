"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronRight, Clock, Eye } from "lucide-react";
import Link from "next/link";

import blogSectionData from "@/data/Home/blogSection.json";

export default function BlogSection() {
  return (
    <section className="py-12 md:py-24 bg-[#05105A] relative overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-600/10 blur-[150px] -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] -z-0 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-20 gap-10">
          <div className="max-w-3xl text-left">
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="flex items-center gap-2 text-blue-400 font-black tracking-[0.4em] uppercase text-[9px] mb-6"
            >
               <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Digital Intelligence Hub
            </motion.div>
            <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-2xl md:text-4xl lg:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase italic"
            >
               Market <br/> <span className="text-blue-500 non-italic">Signals.</span>
            </motion.h2>
          </div>
          <Link href="/blog" className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-black text-[11px] uppercase tracking-widest hover:bg-white hover:text-[#05105A] transition-all flex items-center gap-3 group">
            ENTER ARCHIVE <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {blogSectionData.map((post, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group relative flex flex-col h-full bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden hover:bg-white/10 hover:border-blue-500/40 transition-all cursor-pointer shadow-2xl"
            >
              <Link href="/blog" className="absolute inset-0 z-30" />
              
              {/* Media Container */}
              <div className="relative h-60 overflow-hidden m-2 rounded-[2rem]">
                <div className="absolute inset-0 bg-blue-900/40 group-hover:opacity-0 transition-opacity duration-700 z-10" />
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                
                {/* Meta Pills */}
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <span className="px-4 py-1.5 rounded-full bg-[#05105A]/80 backdrop-blur-xl text-[8px] font-black text-blue-400 uppercase tracking-widest border border-white/10">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8 md:p-10 flex flex-col flex-grow text-left">
                <div className="flex items-center gap-4 mb-6 opacity-40 group-hover:opacity-100 transition-opacity">
                   <div className="flex items-center gap-1.5 text-[8px] font-bold text-white uppercase tracking-widest">
                      <Clock className="w-2.5 h-2.5 text-blue-400" /> 8m Read
                   </div>
                   <div className="flex items-center gap-1.5 text-[8px] font-bold text-white uppercase tracking-widest">
                      <Eye className="w-2.5 h-2.5 text-blue-400" /> 2.4k Views
                   </div>
                </div>

                <h3 className="text-xl font-black text-white mb-4 leading-tight group-hover:text-blue-400 transition-colors tracking-tighter italic">
                  "{post.title}"
                </h3>
                
                <p className="text-blue-100/40 text-[15px] leading-relaxed mb-8 flex-grow font-light group-hover:text-blue-100/60 transition-colors">
                  {post.excerpt}
                </p>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                   <div className="flex items-center gap-3 text-[9px] font-black text-white uppercase tracking-widest">
                      ACCESS DATA <ChevronRight className="w-3 h-3 text-blue-500 group-hover:translate-x-1 transition-transform" />
                   </div>
                   <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">
                      {post.date}
                   </span>
                </div>
              </div>

              {/* Bottom Glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
