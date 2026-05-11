"use client";

import React from "react";

export const SectionHeader = ({ title, subtitle, light = false }) => (
  <div className="text-center mb-16 md:mb-24">
    {subtitle && (
      <span className={`inline-block text-[9px] font-black tracking-[0.4em] uppercase mb-4 ${light ? 'text-blue-400' : 'text-blue-600'}`}>
        {subtitle}
      </span>
    )}
    <h2 className={`text-4xl md:text-6xl font-black tracking-tighter uppercase italic leading-none ${light ? 'text-white' : 'text-[#05105A]'}`}>
      {title}
    </h2>
  </div>
);
