"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import data from "@/data/Blog/CaseStudies.json";

const CaseStudies = () => {
  return (
    <section className="py-20 md:py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-[#05105A] leading-tight tracking-tighter uppercase italic">
            {data.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {data.stories.map((story, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2.5rem] bg-white border border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-500 relative group"
            >
              <Quote className="absolute top-8 right-8 w-8 h-8 text-blue-500/10 group-hover:text-blue-500/20 transition-colors" />
              <h3 className="text-xl md:text-2xl font-black text-[#05105A] leading-tight tracking-tight uppercase italic mb-6 group-hover:text-blue-600 transition-colors">
                {story.title}
              </h3>
              <p className="text-gray-500 font-light text-sm leading-relaxed mb-8">
                {story.description}
              </p>
              <button className="text-blue-600 font-black text-[9px] uppercase tracking-widest border-b-2 border-blue-600 pb-1 hover:border-blue-700 hover:text-blue-700 transition-all">
                Read Success Story
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
