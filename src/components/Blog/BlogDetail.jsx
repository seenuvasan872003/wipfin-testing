"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, Share2, MessageSquare, ChevronRight } from "lucide-react";
import FAQ from "@/components/Shared/FAQ";
import CTA from "@/components/Shared/CTA";

import blogPosts from "@/data/Blog/blogData.json";

export default function BlogDetail() {
  const { id } = useParams();
  const router = useRouter();
  
  const post = blogPosts.find(p => p.id === id) || blogPosts[0]; // Fallback to first post for demo

  return (
    <main className="min-h-screen bg-white">
      {/* Article Hero */}
      <section className="pt-24 pb-16 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 backdrop-blur-3xl -z-10" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.button 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest mb-10 hover:gap-3 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> BACK TO INSIGHTS
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-[8px] font-black uppercase tracking-widest mb-6">
              {post.category}
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-[#05105A] mb-8 tracking-tighter leading-[1.1]">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-[9px] font-bold text-gray-400 uppercase tracking-widest pb-10 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                {post.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                {post.readingTime}
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                12 COMMENTS
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto rounded-[2rem] overflow-hidden mb-12 shadow-2xl border border-gray-100 aspect-video bg-gray-100"
          >
            <img src={post.image} className="w-full h-full object-cover" alt={post.title} />
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Sidebar Tools */}
            <div className="lg:col-span-1 flex lg:flex-col gap-5 sticky top-32 h-fit">
              <button className="p-3.5 rounded-xl bg-gray-50 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all shadow-sm">
                <Share2 className="w-4 h-4" />
              </button>
              <button className="p-3.5 rounded-xl bg-gray-50 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all shadow-sm">
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="lg:col-span-11 prose prose-sm md:prose-base prose-blue max-w-none">
              <div 
                className="text-gray-600 leading-relaxed space-y-6 font-light"
                dangerouslySetInnerHTML={{ __html: post.content || post.excerpt }} 
              />

              <div className="mt-16 p-8 md:p-12 rounded-[2.5rem] bg-[#05105A] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/20 rounded-full blur-[80px] -mr-24 -mt-24" />
                <h3 className="text-2xl font-black mb-4 tracking-tighter">Download the Full Architecture Report</h3>
                <p className="text-blue-100/60 mb-8 text-base font-light max-w-xl leading-relaxed">
                  Get our exclusive 45-page deep dive into autonomous financial engines, including implementation blueprints and vendor comparisons.
                </p>
                <button className="px-8 py-4 rounded-xl bg-blue-600 text-white font-black text-xs uppercase tracking-widest hover:bg-blue-500 transition-all flex items-center gap-2.5 shadow-xl shadow-blue-600/20">
                  DOWNLOAD PDF <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ theme="white" />
      <CTA />
    </main>
  );
}
