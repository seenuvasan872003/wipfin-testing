"use client";

import Hero from "./Hero";
import Featured from "./Featured";
import Categories from "./Categories";
import LatestGrid from "./LatestGrid";
import Trending from "./Trending";
import AIInsights from "./AIInsights";
import CaseStudies from "./CaseStudies";
import IndustryNews from "./IndustryNews";
import Newsletter from "./Newsletter";
import PopularTags from "./PopularTags";
import Experts from "./Experts";

import FAQ from "@/components/Shared/FAQ";
import CTA from "@/components/Shared/CTA";

export default function Blog() {
  return (
    <main className="min-h-screen bg-white selection:bg-blue-600 selection:text-white">
      <Hero />
      <Featured />
      <Categories />
      <LatestGrid />
      <Trending />
      <AIInsights />
      <CaseStudies />
      <IndustryNews />
      <Newsletter />
      <PopularTags />
      <Experts />
      <FAQ theme="white" />
      <CTA />
    </main>
  );
}
