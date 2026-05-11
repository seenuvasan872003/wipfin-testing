"use client";

import Hero from "@/components/Home/Hero";
import WhatWeDo from "@/components/Home/WhatWeDo";
import IntegrationMarquee from "@/components/Home/IntegrationMarquee";
import ResultsSection from "@/components/Home/ResultsSection";
import ComparisonSection from "@/components/Home/ComparisonSection";
import ServicesSection from "@/components/Home/ServicesSection";
import FAQ from "@/components/Shared/FAQ";
import ContactSection from "@/components/Home/ContactSection";
import TestimonialsSection from "@/components/Home/TestimonialsSection";
import CTA from "@/components/Shared/CTA";

// Unwanted sections (Moved to new locations but kept commented out as per current Home.jsx state)
/*
import BentoFeatures from "@/components/Home/BentoFeatures";
import InteractiveDashboard from "@/components/Home/InteractiveDashboard";
import ComparisonSection from "@/components/Home/ComparisonSection";
import BlogSection from "@/components/Home/BlogSection";
import ContactSection from "@/components/Home/ContactSection";
*/

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <WhatWeDo />
      <IntegrationMarquee />
      <ResultsSection />
      <ComparisonSection />
      <ServicesSection />
      {/* <BentoFeatures /> */}
      {/* <InteractiveDashboard /> */}
      {/* <ComparisonSection /> */}
      {/* <BlogSection /> */}
      {/* <ContactSection /> */}
      <ContactSection />
      <FAQ />
      <TestimonialsSection />
      <CTA />
    </main>
  );
}
