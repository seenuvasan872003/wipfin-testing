"use client";

import React from "react";
import Hero from "./Hero";
import Overview from "./Overview";
import CoreGrid from "./CoreGrid";
import Workflow from "./Workflow";
import WhyChoose from "./WhyChoose";
import AutomationTech from "./AutomationTech";
import Industries from "./Industries";
import Integrations from "./Integrations";
import Security from "./Security";
import Metrics from "./Metrics";
import CTA from "@/components/Shared/CTA";

export default function Services() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Overview />
      <CoreGrid />
      <Workflow />
      <WhyChoose />
      <AutomationTech />
      <Industries />
      <Integrations />
      <Security />
      <Metrics />
      <CTA />
    </main>
  );
}
