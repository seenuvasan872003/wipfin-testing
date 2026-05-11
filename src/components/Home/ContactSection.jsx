"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MapPin, Phone, Mail, AlertCircle, Check, Loader2, Globe, ShieldCheck, Zap } from "lucide-react";

// Spreadsheet API Configuration
// Replace with your Google Script URL or SheetDB/SheetBest endpoint
const SPREADSHEET_API_URL = "https://script.google.com/macros/s/AKfycbyzC5iY1QzoPXUwscpf3mTNk6vRU8DVdCjnw2l4gk3dt282OMC1pSIT2-NP99HBMDrb/exec";

export default function ContactSection() {
  const form = useRef();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!formData.firstName) newErrors.firstName = "Required";
    if (!formData.lastName) newErrors.lastName = "Required";
    if (!formData.company) newErrors.company = "Required";
    if (!formData.phone) newErrors.phone = "Required";
    if (!formData.email) newErrors.email = "Required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccess(false);
    } else {
      setErrors({});
      setIsSending(true);

      const queryString = new URLSearchParams(formData).toString();

      fetch(`${SPREADSHEET_API_URL}?${queryString}`, {
        method: 'GET',
        mode: 'no-cors',
      })
        .then(() => {
          setSuccess(true);
          setFormData({ firstName: '', lastName: '', email: '', company: '', phone: '', message: '' });
        })
        .catch((error) => {
          console.error('Submission Error:', error);
        })
        .finally(() => {
          setIsSending(false);
          setTimeout(() => setSuccess(false), 5000);
        });
    }
  };

  return (
    <section id="contact" className="py-12 md:py-24 bg-white relative overflow-hidden text-left md:text-left">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[40%] h-full bg-blue-50/40 blur-[120px] -z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-start">

          {/* Left Column: Context & Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col text-left"
          >
            <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 md:mb-7 block">Inquiry Channel // Wipfin</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#05105A] leading-[0.9] tracking-tighter uppercase italic mb-6 md:mb-8 text-left">
              Establish <br /> <span className="text-blue-600 non-italic">Contact.</span>
            </h2>
            <p className="text-[15px] md:text-base text-gray-400 font-light mb-10 md:mb-12 leading-relaxed max-w-lg border-l-2 border-gray-100 pl-6 md:pl-8 text-left">
              Deploy the Wipfin engine into your ecosystem. Our architecture specialists are ready to discuss your scale requirements.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              {[
                { title: "Direct Intelligence", val: "hello@wipfin.com", icon: Mail },
                { title: "Global Operations", val: "+91 9876543210", icon: Phone },
                { title: "Sovereign HQ", val: "San Francisco, CA", icon: MapPin },
                { title: "Network Status", val: "Operational", icon: Zap }
              ].map((item, i) => (
                <div key={i} className="group p-5 rounded-[2rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl transition-all duration-500 text-left">
                  <div className="w-9 h-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-blue-600 mb-3 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">{item.title}</h4>
                  <p className="text-[13px] font-bold text-[#05105A]">{item.val}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 md:mt-12 pt-10 md:pt-12 border-t border-gray-100 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 opacity-40 text-left">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[8px] font-black uppercase tracking-widest">SOC2 TYPE II</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[8px] font-black uppercase tracking-widest">Global Sync</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-6 md:p-10 lg:p-12 rounded-[2rem] md:rounded-[3rem] shadow-[0_30px_60px_rgba(5,16,90,0.1)] border border-gray-100 relative overflow-hidden text-left"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-3xl" />

            <h3 className="text-xl md:text-2xl font-black text-[#05105A] mb-6 md:mb-8 tracking-tighter uppercase italic text-left">Secure Transmission</h3>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-emerald-50 text-emerald-600 p-4 rounded-xl flex items-center gap-2 text-[13px] border border-emerald-100 font-bold"
                  >
                    <Check className="w-4 h-4 shrink-0" /> Transmission Received Successfully.
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">First Name</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className={`w-full px-5 py-3.5 rounded-xl bg-gray-50 border ${errors.firstName ? 'border-red-300' : 'border-gray-100'} focus:bg-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none text-[13px] font-medium text-[#05105A]`}
                    placeholder="E.g. Alexander"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Last Name</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className={`w-full px-5 py-3.5 rounded-xl bg-gray-50 border ${errors.lastName ? 'border-red-300' : 'border-gray-100'} focus:bg-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none text-[13px] font-medium text-[#05105A]`}
                    placeholder="E.g. Hamilton"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Corporate Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-5 py-3.5 rounded-xl bg-gray-50 border ${errors.email ? 'border-red-300' : 'border-gray-100'} focus:bg-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none text-[13px] font-medium text-[#05105A]`}
                  placeholder="name@institution.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className={`w-full px-5 py-3.5 rounded-xl bg-gray-50 border ${errors.company ? 'border-red-300' : 'border-gray-100'} focus:bg-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none text-[13px] font-medium text-[#05105A]`}
                    placeholder="Acme Enterprises"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-5 py-3.5 rounded-xl bg-gray-50 border ${errors.phone ? 'border-red-300' : 'border-gray-100'} focus:bg-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none text-[13px] font-medium text-[#05105A]`}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Intelligence Requirements</label>
                <textarea
                  rows="3"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none text-[13px] font-medium text-[#05105A] resize-none"
                  placeholder="Describe your current infrastructure bottlenecks..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSending}
                className={`w-full py-5 rounded-xl font-black text-[10px] uppercase tracking-[0.3em] transition-all flex justify-center items-center gap-3 ${isSending ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-[#05105A] hover:bg-blue-600 text-white shadow-2xl shadow-blue-900/20'}`}
              >
                {isSending ? (
                  <>Initializing... <Loader2 className="w-4 h-4 animate-spin" /></>
                ) : (
                  <>Submit Transmission <Send className="w-4 h-4 group-hover:translate-x-1" /></>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
