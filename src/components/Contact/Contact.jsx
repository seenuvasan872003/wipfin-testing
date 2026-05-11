"use client";

import React from "react";
import Hero from "./Hero";
import InfoForm from "./InfoForm";
import Map from "./Map";
import FAQ from "./FAQ";
import FinalCTA from "./FinalCTA";

export default function Contact() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <InfoForm />
      <Map />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
