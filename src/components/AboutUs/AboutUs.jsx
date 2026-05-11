"use client";

import React from "react";
import Hero from "./Hero";
import CompanyOverview from "./CompanyOverview";
import MissionVision from "./MissionVision";
import OurStory from "./OurStory";
import Differentiation from "./Differentiation";
import GlobalPresence from "./GlobalPresence";
import Leadership from "./Leadership";
import TechInnovation from "./TechInnovation";
import ComplianceSecurity from "./ComplianceSecurity";
import ProcessWorkflow from "./ProcessWorkflow";
import Achievements from "./Achievements";
import CareersCulture from "./CareersCulture";
import FinalCTA from "./FinalCTA";

export default function AboutUs() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <CompanyOverview />
      <MissionVision />
      <OurStory />
      <Differentiation />
      <GlobalPresence />
      <Leadership />
      <TechInnovation />
      <ComplianceSecurity />
      <ProcessWorkflow />
      <Achievements />
      <CareersCulture />
      <FinalCTA />
    </main>
  );
}
