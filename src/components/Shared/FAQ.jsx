"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "Do you require new software implementation?",
    answer: "No. Our architecture is designed to integrate seamlessly with your current ecosystem. We work directly on your existing systems and data layers, meaning there is no additional investment required in new software or long-term implementation cycles. This approach ensures immediate operational continuity without the friction of a platform migration."
  },
  {
    question: "How secure are your services?",
    answer: "Security is the bedrock of our infrastructure. Wipfin is SSAE 18 and ISAE 3402 Type 2 certified, adhering to the highest global standards for financial controls and data protection. We utilize military-grade encryption for all data in transit and at rest, coupled with multi-factor authentication and continuous security monitoring to ensure your financial assets remain impenetrable."
  },
  {
    question: "What industries do you support?",
    answer: "While we specialize in high-growth technology and financial services, our autonomous engine is industry-agnostic. We serve a diverse range of clients from early-stage startups to established mid-sized companies and global enterprises across manufacturing, retail, logistics, and professional services, tailoring our logic to meet the specific compliance and reporting needs of each sector."
  },
  {
    question: "How quickly can we get started?",
    answer: "Our deployment methodology is optimized for speed. While a typical onboarding cycle takes between two to four weeks, this timeframe depends on the complexity of your current workflows and the scope of automation required. We follow a phased integration approach that allows you to see tangible efficiency gains within the first 14 days of our partnership."
  },
  {
    question: "Do you provide customized solutions?",
    answer: "Absolutely. We recognize that every financial operation has unique nuances. Every solution we deploy is custom-architected to align perfectly with your internal business processes, specific reporting requirements, and long-term strategic goals. We don't believe in one-size-fits-all; we build bespoke financial intelligence layers that evolve alongside your business."
  }
];

export default function FAQ({ theme = "dark" }) {
  const [openIndex, setOpenIndex] = useState(null);
  const isWhite = theme === "white";

  return (
    <section className={`py-12 md:py-24 relative overflow-hidden transition-colors duration-500 ${isWhite ? "bg-white" : "bg-[#05105A]"}`}>
      {/* Background Decor */}
      {!isWhite && (
        <>
          <div className="absolute top-0 left-1/4 w-1/2 h-full bg-blue-600/5 blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />
        </>
      )}
      {isWhite && (
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      )}

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5 ${
              isWhite ? "bg-blue-50 border-blue-100" : "bg-blue-500/10 border-blue-400/20"
            } border`}
          >
            <HelpCircle className={`w-3 h-3 ${isWhite ? "text-blue-600" : "text-blue-400"}`} />
            <span className={`${isWhite ? "text-blue-600" : "text-blue-400"} text-[9px] font-bold tracking-[0.3em] uppercase`}>Intelligence Base</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-2xl md:text-4xl font-black tracking-tighter mb-5 ${isWhite ? "text-[#05105A]" : "text-white"}`}
          >
            Frequently Asked Questions
          </motion.h2>
          <p className={`text-base font-light ${isWhite ? "text-gray-500" : "text-blue-100/40"}`}>
            Everything you need to know about the Wipfin autonomous finance ecosystem.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-[2rem] border transition-all duration-500 backdrop-blur-md ${
                isWhite
                ? openIndex === idx 
                  ? "bg-white/70 border-blue-200 shadow-xl" 
                  : "bg-white/40 border-white/50 hover:border-blue-100 shadow-sm"
                : openIndex === idx 
                  ? "bg-white/10 border-white/20 shadow-2xl" 
                  : "bg-white/5 border-white/5 hover:border-white/10"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-5 md:p-6 flex items-center justify-between text-left group"
              >
                <span className={`text-base md:text-lg font-bold transition-colors duration-300 ${
                  isWhite
                  ? openIndex === idx ? "text-[#05105A]" : "text-[#05105A]/70 group-hover:text-[#05105A]"
                  : openIndex === idx ? "text-white" : "text-white/70 group-hover:text-white"
                }`}>
                  {faq.question}
                </span>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${
                  openIndex === idx 
                  ? isWhite ? "bg-blue-600 rotate-180" : "bg-blue-500 rotate-180" 
                  : isWhite ? "bg-gray-100" : "bg-white/10"
                }`}>
                  {openIndex === idx ? (
                    <Minus className="w-3 h-3 text-white" />
                  ) : (
                    <Plus className={`w-3 h-3 ${isWhite ? "text-[#05105A]" : "text-white"}`} />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className={`p-5 md:p-6 pt-0 border-t ${isWhite ? "border-blue-50" : "border-white/5"}`}>
                      <p className={`leading-relaxed text-[15px] font-light ${isWhite ? "text-gray-600" : "text-blue-100/60"}`}>
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center flex flex-col items-center"
        >
          <p className={`text-[13px] mb-5 font-bold tracking-wide uppercase ${isWhite ? "text-gray-500" : "text-blue-100/50"}`}>
            Still have questions?
          </p>
          <Link 
            href="/contact" 
            className="group px-7 py-3.5 rounded-full bg-blue-600 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-500 transition-all shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:shadow-[0_15px_40px_rgba(37,99,235,0.5)] flex items-center gap-2.5 active:scale-95"
          >
            Contact Support <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
