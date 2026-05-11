"use client";

import { motion } from "framer-motion";
import { Shield, Zap, ArrowRight, Activity, Globe, Lock } from "lucide-react";
import Link from "next/link";

const DASHBOARD_IMAGE = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#05105A] py-16 md:py-24 px-4">
      {/* Dynamic Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Animated Mesh Gradient */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[100px]" />
        
        {/* Technical Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px' 
          }} 
        />

        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80"
          className="w-full h-full object-cover mix-blend-overlay"
          alt="Technical Background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05105A] via-transparent to-[#05105A]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full pt-12 md:pt-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-[55%] text-center lg:text-left"
          >
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 font-black text-[9px] text-blue-400 tracking-[0.4em] uppercase w-fit mx-auto lg:mx-0 shadow-xl"
            >
              <span className="flex h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              Sovereign Finance Engine v4.0
            </motion.div>

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-white leading-[0.9] mb-6 tracking-tighter uppercase italic">
              Autonomous <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-600 non-italic">
                Financial Operations.
              </span>
            </h1>

            <p className="text-[14px] md:text-base lg:text-[17px] text-blue-100/50 font-light leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0 border-l-2 border-blue-500/30 pl-6">
              Replace fragmented, manual finance workflows with a unified, AI-powered intelligence layer designed for high-performance global enterprises.<br/><br/>
              WIPFIN delivers scalable finance and accounting solutions through automation, workflow optimization, and real-time financial intelligence.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start items-center">
              <Link href="/contact" className="w-full sm:w-auto px-10 py-5 rounded-xl bg-blue-600 text-white font-black hover:bg-blue-500 transition-all flex items-center justify-center gap-3 group shadow-[0_20px_50px_rgba(37,99,235,0.3)] active:scale-95 text-sm uppercase">
                START YOUR TRANSFORMATION <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <div className="flex items-center gap-3">
                 <div className="flex -space-x-2.5">
                    {[1,2,3].map(i => (
                       <div key={i} className="w-9 h-9 rounded-full border-2 border-[#05105A] bg-blue-500 overflow-hidden shadow-xl">
                          <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                       </div>
                    ))}
                 </div>
                 <div className="text-left">
                    <p className="text-white font-black text-xs">500+ Enterprises</p>
                    <p className="text-[9px] text-blue-400 font-bold uppercase tracking-widest">Managed Globally</p>
                 </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 items-center justify-center lg:justify-start mt-12 opacity-30 group-hover:opacity-60 transition-opacity">
              {[
                { icon: Lock, text: "SSAE 18 Certified" },
                { icon: Globe, text: "40+ Active Markets" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-[9px] font-black tracking-[0.2em] uppercase text-white">
                  <item.icon className="w-3.5 h-3.5 text-blue-500" /> {item.text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Enhanced Interactive Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="w-full lg:w-[45%] relative"
          >
            {/* Floating Decorative Elements */}
            <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"
            />

            <div className="relative group">
               {/* Main Frame */}
               <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.6)] border border-white/10 p-1.5 bg-white/5 backdrop-blur-3xl transform group-hover:rotate-1 transition-transform duration-700">
                  <img
                    src={DASHBOARD_IMAGE}
                    alt="Autonomous Finance Dashboard"
                    className="w-full aspect-[4/3] object-cover rounded-[2rem] opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                  />
                  
                  {/* Subtle Scan Line Effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent h-16 w-full animate-scan" style={{ top: '-100%' }} />
               </div>

               {/* Overlay 1: Live Status */}
               {/* <motion.div 
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="absolute top-10 -right-4 md:-right-8 z-20 p-5 rounded-2xl bg-white text-[#05105A] shadow-2xl border border-gray-100 max-w-[180px]"
               >
                  <div className="flex items-center gap-2.5 mb-3">
                     <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
                        <Activity className="w-3.5 h-3.5 text-blue-600" />
                     </div>
                     <div>
                        <p className="text-[7px] font-black uppercase text-gray-400 tracking-widest">Logic Load</p>
                        <p className="text-[10px] font-black text-blue-600">Optimal</p>
                     </div>
                  </div>
                  <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                     <motion.div 
                        initial={{ width: "0%" }}
                        animate={{ width: "75%" }}
                        transition={{ duration: 1, delay: 1 }}
                        className="h-full bg-blue-600"
                     />
                  </div>
               </motion.div> */}

               {/* Overlay 2: System Secure */}
               <motion.div 
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="absolute -bottom-8 -left-4 md:-left-8 z-20 px-6 py-4 rounded-2xl bg-[#05105A] text-white shadow-2xl border border-white/10 backdrop-blur-xl"
               >
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-400/30">
                        <Shield className="w-4 h-4 text-blue-400" />
                     </div>
                     <div>
                        <p className="text-[9px] font-black uppercase text-blue-400 tracking-widest mb-0.5">Security</p>
                        <p className="text-xs font-bold tracking-tight text-nowrap">Immutable Node Active</p>
                     </div>
                  </div>
               </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
}
