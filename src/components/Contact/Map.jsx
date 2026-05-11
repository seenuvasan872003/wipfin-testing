"use client";

import React from "react";
import { ExternalLink } from "lucide-react";

const Map = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#05105A] tracking-tighter mb-4 uppercase italic">Our Global Presence</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
            With delivery centers across multiple regions, WIPFIN ensures seamless support and scalable financial operations for businesses worldwide.
          </p>
        </div>
        
        <div className="w-full h-[500px] rounded-[3rem] overflow-hidden border border-gray-200 shadow-2xl relative group">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5978671838902!2d80.25743547484304!3d13.061249487262431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526604f33cea8f%3A0x93dfce45454eb81c!2sWeboin!5e0!3m2!1sen!2sin!4v1778225408578!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Global HQ Map"
          ></iframe>

          {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5978671838902!2d80.25743547484304!3d13.061249487262431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526604f33cea8f%3A0x93dfce45454eb81c!2sWeboin!5e0!3m2!1sen!2sin!4v1778225408578!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
          <div className="absolute bottom-8 right-8">
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-white rounded-2xl shadow-2xl text-[#05105A] font-black text-sm hover:bg-gray-50 transition-all hover:scale-105 uppercase"
            >
              Explore Locations <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Map;
