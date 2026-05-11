"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, ShieldCheck, ChevronDown } from "lucide-react";
import Link from "next/link";
import navigationData from "@/data/Shared/navigation.json";

export default function IslandNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-50 flex justify-center pt-5 px-4 pointer-events-none"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className={`pointer-events-auto w-full max-w-5xl rounded-[2rem] transition-all duration-700 flex items-center justify-between px-6 py-3.5 ${isScrolled
          ? "bg-white/60 backdrop-blur-2xl shadow-[0_20px_50px_rgba(5,16,90,0.1),inset_0_0_20px_rgba(255,255,255,0.4)] border border-white/50"
          : "bg-white/10 backdrop-blur-md border border-white/20 shadow-[inset_0_0_15px_rgba(255,255,255,0.05)]"
          }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer z-50 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
            <ShieldCheck className="w-4 h-4 text-white" fill="white" />
          </div>
          <span className={`font-black text-xl tracking-tighter uppercase ${isScrolled ? "text-primary" : "text-white"}`}>
            WIP<span className="text-blue-500 italic">FIN</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-5 lg:space-x-7">
          {navigationData.links.map((link) => (
            <div key={link.name} className="relative group/nav">
              <Link
                href={link.href}
                className={`relative flex items-center gap-1 group px-1 py-1 text-[11px] font-black uppercase tracking-widest transition-colors hover:text-blue-500 ${isScrolled ? "text-gray-600" : "text-white/90"
                  }`}
              >
                {link.name}
                <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </Link>
            </div>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Link href={navigationData.cta.href} className="relative group px-6 py-2.5 rounded-2xl overflow-hidden bg-primary text-white font-black text-[11px] uppercase tracking-widest transition-all hover:scale-105 hover:shadow-[0_10px_30px_rgba(5,16,90,0.2)] inline-flex items-center">
            <span className="relative z-10 flex items-center gap-2">
              {navigationData.cta.name} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-blue-600 transform opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className={`w-5 h-5 ${isScrolled ? "text-primary" : "text-white"}`} />
          ) : (
            <Menu className={`w-5 h-5 ${isScrolled ? "text-primary" : "text-white"}`} />
          )}
        </button>
      </div>

      {/* Floating Mobile Menu Card */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-24 left-4 right-4 z-[100] pointer-events-auto bg-white/40 backdrop-blur-3xl rounded-[2.5rem] p-8 shadow-[0_40px_100px_rgba(5,16,90,0.2),inset_0_0_30px_rgba(255,255,255,0.4)] border border-white/50 md:hidden"
          >
            <div className="flex flex-col gap-5 max-h-[70vh] overflow-y-auto no-scrollbar">
              <div className="flex flex-col items-start space-y-5">
                {navigationData.links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-2xl font-black text-primary hover:text-blue-600 transition-all tracking-tighter uppercase italic"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}

                <div className="pt-8 w-full flex flex-col items-center gap-4 border-t border-gray-100">
                  <Link
                    href={navigationData.cta.href}
                    onClick={() => setMobileOpen(false)}
                    className="w-full max-w-xs h-14 rounded-2xl bg-primary text-white font-black flex items-center justify-center shadow-2xl shadow-primary/20 uppercase tracking-[0.2em] text-[11px]"
                  >
                    {navigationData.cta.name}
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
