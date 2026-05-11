"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Globe, Mail, Phone, Clock, ShieldCheck, Check,
  Loader2, Send, ChevronRight
} from "lucide-react";

// Spreadsheet API Configuration
// Replace with your Google Script URL or SheetDB/SheetBest endpoint
const SPREADSHEET_API_URL = "https://script.google.com/macros/s/AKfycbyzC5iY1QzoPXUwscpf3mTNk6vRU8DVdCjnw2l4gk3dt282OMC1pSIT2-NP99HBMDrb/exec";

const InfoForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const services = [
    "Procure-to-Pay",
    "Order-to-Cash",
    "Record-to-Report",
    "FP&A",
    "Compliance & Risk"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    const queryString = new URLSearchParams(formData).toString();

    fetch(`${SPREADSHEET_API_URL}?${queryString}`, {
      method: 'GET',
      mode: 'no-cors',
    })
      .then(() => {
        setSuccess(true);
        setFormData({ fullName: '', email: '', company: '', phone: '', service: '', message: '' });
      })
      .catch((error) => {
        console.error('Submission Error:', error);
        alert("Transmission Error. Please check your connection.");
      })
      .finally(() => {
        setIsSending(false);
        setTimeout(() => setSuccess(false), 5000);
      });
  };

  return (
    <section className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-start">

          {/* Left: Contact Information Section */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-[#05105A] tracking-tighter mb-8 uppercase italic leading-[0.9]">
                Let’s Build Smarter <br /> Financial Operations
              </h2>
              <p className="text-gray-500 font-light leading-relaxed mb-12 text-lg border-l-4 border-blue-600/20 pl-8">
                Our team of finance and accounting specialists is ready to help you optimize workflows, reduce operational inefficiencies, and unlock real-time financial intelligence.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: <Globe className="w-5 h-5" />, label: "Global Presence", value: "US | India | Philippines", color: "border-blue-400" },
                  { icon: <Mail className="w-5 h-5" />, label: "Support Node", value: "info@wipfin.com", color: "border-cyan-400" },
                  { icon: <Phone className="w-5 h-5" />, label: "Communication Line", value: "+1 (800) 000-0000", color: "border-indigo-400" },
                  { icon: <Clock className="w-5 h-5" />, label: "Service Availability", value: "Mon – Fri | 9AM – 6PM", color: "border-emerald-400" }
                ].map((card, idx) => (
                  <div key={idx} className={`bg-gray-50/50 p-7 rounded-[2.5rem] border-l-4 ${card.color} shadow-sm group hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500`}>
                    <div className="w-12 h-12 rounded-2xl bg-[#05105A] text-white flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all">
                      {card.icon}
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">{card.label}</p>
                    <p className="text-sm font-black text-[#05105A] whitespace-pre-line leading-tight italic tracking-tighter">{card.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose WIPFIN Section */}
            <div className="bg-[#05105A] rounded-[3.5rem] p-12 text-white relative overflow-hidden group shadow-[0_40px_80px_rgba(5,16,90,0.25)]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-blue-500/20 transition-colors duration-700" />
              <h3 className="text-2xl font-black mb-10 tracking-tighter uppercase italic flex items-center gap-4">
                <ShieldCheck className="w-6 h-6 text-blue-400" />
                Sovereign Protocol
              </h3>
              <div className="space-y-6">
                {[
                  "AI-Powered Financial Automation",
                  "99.9% Operational Accuracy",
                  "Global Delivery Infrastructure",
                  "SSAE 18 & ISAE 3402 Certified",
                  "Enterprise Security Standards"
                ].map((point, idx) => (
                  <div key={idx} className="flex items-center gap-5 group/item">
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-blue-400 border border-white/10 group-hover/item:bg-blue-600 group-hover/item:text-white group-hover/item:border-transparent transition-all">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-blue-100/60 group-hover/item:text-white transition-colors uppercase text-xs tracking-widest">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white p-8 md:p-12 rounded-[3rem] shadow-[0_40px_100px_rgba(5,16,90,0.08)] border border-gray-100 relative"
          >
            <div className="mb-10">
              <h2 className="text-3xl font-black text-[#05105A] tracking-tighter mb-4 uppercase italic">Request a Consultation</h2>
              <p className="text-gray-400 font-light">Fill out the form below and our team will get back to you within 24 hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl flex items-center gap-3 text-sm border border-emerald-100 font-bold mb-6"
                >
                  <Check className="w-5 h-5 shrink-0" />
                  Success: Your message has been sent successfully!
                </motion.div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none text-[#05105A] font-medium"
                    placeholder="Your Full Name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Business Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none text-[#05105A] font-medium"
                    placeholder="email@company.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Company Name</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none text-[#05105A] font-medium"
                    placeholder="Your Company"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none text-[#05105A] font-medium"
                    placeholder="+1 (XXX) XXX-XXXX"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Service Interested In</label>
                <div className="relative">
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none text-[#05105A] font-medium appearance-none cursor-pointer"
                  >
                    <option value="">Select a Service</option>
                    {services.map(service => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                  <ChevronRight className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none rotate-90" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Message</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none text-[#05105A] font-medium resize-none"
                  placeholder="How can we help you?"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-6 rounded-2xl bg-[#05105A] hover:bg-blue-600 text-white font-black text-xl transition-all shadow-[0_30px_60px_rgba(5,16,90,0.2)] flex items-center justify-center gap-4 group disabled:opacity-70 disabled:cursor-not-allowed uppercase hover:scale-[1.02] active:scale-[0.98]"
              >
                {isSending ? (
                  <><Loader2 className="w-6 h-6 animate-spin" /> Initializing Node...</>
                ) : (
                  <>Submit Request <Send className="w-5 h-5 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" /></>
                )}
              </button>

              <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                Enterprise-Grade Privacy Protocol Active
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InfoForm;
