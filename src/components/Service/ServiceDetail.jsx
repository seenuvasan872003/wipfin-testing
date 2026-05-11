"use client";

/* eslint-disable @next/next/no-img-element */
import servicesData from "@/data/Service/services.json";
import CTA from "@/components/Shared/CTA";
import { ArrowLeft, CheckCircle2, ShieldCheck, Database, Zap } from "lucide-react";
import Link from "next/link";

export default function ServiceDetail({ id }) {
  const service = servicesData.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-black text-[#05105A] uppercase tracking-tighter">Service Not Found</h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white flex flex-col pt-5 md:pt-0 relative">

      {/* Dynamic Hero Section */}
      <section className="relative py-24 md:py-32 bg-[#05105A] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover mix-blend-luminosity opacity-20 scale-105"
          />
          <div className="absolute inset-0 bg-[#05105A]/80 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 md:pl-24">
          <Link href="/#services" className="inline-flex items-center gap-2 text-[10px] font-black text-blue-400 hover:text-white transition-colors mb-10 group uppercase tracking-widest">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> BACK TO NAVIGATION
          </Link>
          
          <div className="mb-5">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-300 text-[9px] font-black tracking-[0.3em] uppercase backdrop-blur-sm shadow-xl">
              Sovereign Architecture: {service.title}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter leading-[1.1] max-w-5xl drop-shadow-2xl uppercase italic">
            {service.title}
          </h1>

          <p className="text-lg md:text-2xl text-blue-100/80 max-w-3xl leading-relaxed font-light mb-10 drop-shadow-md">
            {service.description} Transition your workflows from reactive reconciliation to real-time predictive management using our autonomous engine.
          </p>
        </div>
      </section>

      {/* Enhanced Professional Content Section */}
      <section className="py-20 bg-gray-50 flex-grow relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 md:pl-24">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-start">

            {/* Left Content Column */}
            <div>
              <h2 className="text-2xl md:text-4xl font-black text-[#05105A] mb-6 tracking-tighter uppercase italic underline decoration-blue-500 decoration-4">Strategic Implementation</h2>

              <div className="prose prose-sm md:prose-base text-gray-500 font-light leading-relaxed mb-10">
                {service.longDescription ? (
                  service.longDescription.map((paragraph, index) => (
                    <p key={index} className={index > 0 ? "mt-4" : ""}>
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p>
                    In modern enterprise finance, <strong>{service.title.toLowerCase()}</strong> is no longer a back-office utility—it's a leading indicator of strategic capability. By integrating our autonomous systems, we ensure a direct impact on your bottom line.
                  </p>
                )}
              </div>

              <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-gray-100 shadow-[0_20px_50px_rgba(5,16,90,0.06)] mb-10">
                <h3 className="text-xl font-black text-[#05105A] mb-6 tracking-tighter uppercase italic">System Architecture Benefits</h3>
                <div className="grid sm:grid-cols-1 gap-4">
                  {(service.benefits || [
                    "High-Frequency Sovereign Automation",
                    "SSAE 18 Certified Security Protocols",
                    "End-to-End Deep AI Integration",
                    "Real-Time Analytics & Validations"
                  ]).map((benefit, i) => (
                    <div key={i} className="flex gap-4 items-center p-3.5 rounded-xl bg-gray-50 border border-gray-100 hover:border-blue-200 transition-colors">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                      <span className="text-gray-700 font-bold text-base">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Visual & Conversion Column */}
            <div className="lg:sticky lg:top-32 space-y-6">

              {/* Visual Image Card */}
              <div className="rounded-[2.5rem] overflow-hidden border border-gray-200 shadow-2xl relative h-[350px] group">
                <img
                  src={service.image}
                  alt={`${service.title} Visualization`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05105A] via-[#05105A]/20 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-8">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                    <div className="w-3.5 h-3.5 bg-white rounded-full animate-ping" />
                  </div>
                  <h4 className="text-white font-black text-xl tracking-tighter mb-1 uppercase italic">Active Intelligence</h4>
                  <p className="text-blue-100/70 text-xs font-medium uppercase tracking-widest">Monitoring sovereign execution in real-time.</p>
                </div>
              </div>

              {/* Conversion Card */}
              <div className="bg-[#05105A] p-8 md:p-10 rounded-[2.5rem] border border-blue-900 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/20 rounded-full blur-[50px]" />

                <h3 className="text-xl font-black text-white mb-3 tracking-tighter relative z-10 uppercase italic">Why Next-Gen?</h3>
                <p className="text-blue-100/70 leading-relaxed mb-6 text-sm font-light relative z-10">
                  {service.nextGenWhy || "Legacy systems suffer from deep inefficiencies and brittle integrations. Replace them with modular, highly agile infrastructure that scales with you."}
                </p>

                <div className="space-y-3 relative z-10">
                  <button className="w-full py-4 rounded-xl bg-blue-500 text-white font-black text-[10px] uppercase tracking-widest hover:bg-blue-400 transition-colors shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                    Request Architecture Audit
                  </button>
                  <button className="w-full py-4 rounded-xl bg-white/5 text-white font-bold text-[10px] uppercase tracking-widest hover:bg-white/10 transition-colors border border-white/10">
                    Speak with an Expert
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* NEW EXTRA SECTION: Technical Specifications */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pl-24">
          <div className="text-center max-w-2xl mx-auto mb-12 text-balance">
            <h2 className="text-2xl md:text-4xl font-black text-[#05105A] mb-5 tracking-tighter uppercase italic underline decoration-blue-500 decoration-4">Enterprise-Grade Infrastructure</h2>
            <p className="text-base text-gray-500 font-light leading-relaxed">
              Wipfin ensures every node of your financial architecture operates with zero latency, complete encryption, and perfect historical auditing out of the box.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-gray-50 p-6 md:p-8 rounded-[2rem] border border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 group">
              <div className="w-12 h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#05105A] transition-colors">
                <ShieldCheck className="w-5 h-5 text-[#05105A] group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-lg font-black text-[#05105A] mb-2 uppercase tracking-tighter">Military-Grade Encryption</h4>
              <p className="text-sm text-gray-500 font-light leading-relaxed">End-to-end AES-256 encryption at rest and in transit, natively meeting SOC2 Type II and GDPR requirements.</p>
            </div>

            <div className="bg-gray-50 p-6 md:p-8 rounded-[2rem] border border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 group">
              <div className="w-12 h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#05105A] transition-colors">
                <Database className="w-5 h-5 text-[#05105A] group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-lg font-black text-[#05105A] mb-2 uppercase tracking-tighter">Immutable Ledger</h4>
              <p className="text-sm text-gray-500 font-light leading-relaxed">All financial states are preserved on an append-only distributed ledger preventing tampering or accidental mutation.</p>
            </div>

            <div className="bg-gray-50 p-6 md:p-8 rounded-[2rem] border border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 group">
              <div className="w-12 h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#05105A] transition-colors">
                <Zap className="w-5 h-5 text-[#05105A] group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-lg font-black text-[#05105A] mb-2 uppercase tracking-tighter">Sub-Millisecond Processing</h4>
              <p className="text-sm text-gray-500 font-light leading-relaxed">High-frequency ingestion pipelines clear payloads instantly, maintaining 99.999% uptime during peak loads.</p>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
