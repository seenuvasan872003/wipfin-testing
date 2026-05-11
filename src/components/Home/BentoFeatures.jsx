"use client";

import { motion } from "framer-motion";
import { Workflow, Lock, ShieldAlert, Cpu, Network, Zap, Binary, Fingerprint, Layers, Activity } from "lucide-react";
import bentoData from "@/data/Home/bentoFeatures.json";

export default function BentoFeatures() {
   const data = Object.values(bentoData);

   return (
      <section className="bg-[#05105A] text-white py-12 md:py-24 rounded-t-[3rem] -mt-10 relative z-20 overflow-hidden">
         {/* Background Ambience */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.15),transparent_70%)] pointer-events-none" />

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

            <div className="text-center mb-20 md:mb-24">
               <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="inline-block px-5 py-1.5 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-[0.4em] bg-white/5 backdrop-blur-md mb-6 shadow-2xl"
               >
                  Sovereign Operating System
               </motion.div>
               <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-2xl md:text-4xl lg:text-5xl font-black text-white leading-none tracking-tighter italic"
               >
                  Engineered for <br /> <span className="text-blue-500 non-italic uppercase">Maximum Yield.</span>
               </motion.h2>
            </div>

            {/* Mosaic Design */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

               {/* Main Feature Card (Large) */}
               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="md:col-span-2 md:row-span-2 relative rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group cursor-pointer bg-[#05105A] p-1"
               >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-indigo-600/5 group-hover:opacity-100 transitio n-opacity duration-700" />

                  <div className="relative h-[500px] md:h-[650px] rounded-[2.8rem] bg-[#05105A] overflow-hidden flex flex-col justify-between p-6 md:p-10 lg:p-16">
                     {/* Visual Background (Technical) */}
                     <div className="absolute inset-0 opacity-20 pointer-events-none">
                        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" />
                     </div>

                     {/* Neural Interaction Visual */}
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center opacity-40 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110">
                        <div className="relative w-80 h-80">
                           {[...Array(3)].map((_, i) => (
                              <motion.div
                                 key={i}
                                 animate={{ rotate: 360 * (i % 2 === 0 ? 1 : -1) }}
                                 transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "linear" }}
                                 className={`absolute inset-0 border border-white/${20 - i * 5} rounded-full`}
                                 style={{ padding: `${i * 15}%` }}
                              >
                                 <div className={`w-2 h-2 rounded-full bg-blue-400 absolute top-0 shadow-[0_0_20px_rgba(96,165,250,0.8)]`} />
                              </motion.div>
                           ))}
                           <motion.div
                              animate={{ scale: [1, 1.05, 1], opacity: [0.15, 0.3, 0.15] }}
                              transition={{ duration: 3, repeat: Infinity }}
                              className="absolute inset-0 flex items-center justify-center"
                           >
                              <Fingerprint className="w-24 h-24 text-white/60" />
                           </motion.div>
                        </div>
                     </div>

                     {/* Header Info */}
                     <div className="flex justify-between items-start z-10">
                        <div className="hidden lg:flex w-16 h-16 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl items-center justify-center group-hover:border-blue-500/50 transition-all duration-500">
                           <Binary className="w-8 h-8 text-blue-400" />
                        </div>
                        <div className="flex flex-col items-end text-right ml-auto">
                           <p className="text-[9px] font-black uppercase text-blue-400 tracking-widest mb-2">System Status</p>
                           <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Autonomous Sync: Active</p>
                           </div>
                        </div>
                     </div>

                     {/* Content Footer */}
                     <div className="z-10 max-w-2xl">
                        <h3 className="text-2xl lg:text-3xl font-black mb-6 leading-[0.95] tracking-tighter text-white">
                           {data[0].title} <br />
                           <span className="text-blue-500">The Intelligence Layer.</span>
                        </h3>

                        <p className="text-white/50 text-base leading-relaxed mb-10 font-light">
                           {data[0].description} Replacing manual validation cycles with an immutable, sovereign logic layer that executes at market speed.
                        </p>

                        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
                           {[
                              { val: "99.9%", label: "Uptime SLA" },
                              { val: "0.2ms", label: "Sync Speed" },
                              { val: "4.0", label: "Logic Engine" }
                           ].map((stat, i) => (
                              <div key={i}>
                                 <p className="text-2xl font-black text-white italic tracking-tighter">{stat.val}</p>
                                 <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em] mt-1.5">{stat.label}</p>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </motion.div>

               {/* Secondary Cards Column */}
               <div className="flex flex-col gap-6">
                  {/* Security Card */}
                  <motion.div
                     initial={{ opacity: 0, x: 30 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     className="group relative flex-1 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-10 overflow-hidden cursor-pointer hover:bg-white/10 transition-all duration-700"
                  >
                     <div className="absolute top-[-20%] right-[-20%] w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors" />
                     <div className="relative z-10 flex flex-col h-full justify-between">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all">
                           <ShieldAlert className="w-6 h-6" />
                        </div>
                        <div>
                           <h3 className="text-xl lg:text-2xl font-black mb-3 tracking-tighter text-white">{data[1].title}</h3>
                           <p className="text-blue-100/40 text-base leading-relaxed font-light group-hover:text-blue-100/60 transition-colors">
                              {data[1].description}
                           </p>
                        </div>
                     </div>
                  </motion.div>

                  {/* Performance Card */}
                  <motion.div
                     initial={{ opacity: 0, x: 30 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: 0.1 }}
                     className="group relative flex-1 bg-gradient-to-br from-blue-600 to-blue-800 rounded-[2.5rem] p-8 md:p-10 overflow-hidden cursor-pointer shadow-2xl"
                  >
                     <div className="absolute bottom-[-10%] right-[-10%] w-52 h-52 bg-white/10 rounded-full blur-[80px]" />
                     <div className="relative z-10 flex flex-col h-full justify-between">
                        <div className="flex justify-between items-start mb-8">
                           <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white">
                              <Zap className="w-6 h-6" />
                           </div>
                           <Activity className="w-5 h-5 text-white/30 animate-pulse" />
                        </div>
                        <div>
                           <h3 className="text-2xl font-black mb-3 tracking-tighter text-white">Hyper-Velocity Sync</h3>
                           <p className="text-blue-50/70 text-base leading-relaxed font-light">
                              {data[3].description}
                           </p>
                           <div className="mt-6 flex items-center gap-2.5 text-[9px] font-black uppercase tracking-widest text-white/40">
                              View Benchmarks <Layers className="w-3.5 h-3.5" />
                           </div>
                        </div>
                     </div>
                  </motion.div>
               </div>

            </div>
         </div>
      </section>
   );
}
