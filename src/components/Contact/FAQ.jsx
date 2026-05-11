"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div className="border-b border-gray-100 last:border-0">
    <button
      onClick={onClick}
      className="w-full py-6 flex items-center justify-between text-left group"
    >
      <span className="text-lg font-bold text-[#05105A] group-hover:text-blue-600 transition-colors">{question}</span>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-blue-600 text-white rotate-180' : 'bg-blue-50 text-blue-600'}`}>
        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
      </div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="pb-6 text-gray-500 leading-relaxed font-light">{answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQ = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const faqs = [
    {
      question: "How quickly can your team respond?",
      answer: "Our team typically responds within 24 business hours."
    },
    {
      question: "Do you support international businesses?",
      answer: "Yes, we provide finance and accounting support globally."
    },
    {
      question: "Can I request a customized financial solution?",
      answer: "Absolutely. Our services are tailored to your business requirements."
    },
    {
      question: "Is my financial data secure?",
      answer: "Yes. We follow enterprise-grade security and compliance standards."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-[#05105A] tracking-tighter mb-4 uppercase italic">Frequently Asked Questions</h2>
          <p className="text-gray-400 font-light italic">Get quick answers to common inquiries about our services and delivery model.</p>
        </div>
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-gray-50 shadow-sm">
          {faqs.map((faq, idx) => (
            <FAQItem 
              key={idx}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFaqIndex === idx}
              onClick={() => setOpenFaqIndex(openFaqIndex === idx ? -1 : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
