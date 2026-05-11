"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, CreditCard, DollarSign, ArrowUpRight, TrendingUp, Layers, ShieldCheck, Zap } from "lucide-react";
import viewsData from "@/data/Home/dashboardViews.json";

export default function InteractiveDashboard() {
  const [activeTab, setActiveTab] = useState("revenue");

  const icons = {
    DollarSign: <DollarSign className={`w-5 h-5 text-emerald-500`} />,
    CreditCard: <CreditCard className={`w-5 h-5 text-indigo-500`} />,
    Activity: <Activity className={`w-5 h-5 text-blue-500`} />
  };

  const chartData = {
    revenue: [100, 140, 160, 120, 200, 260, 320, 420, 350, 300, 320, 480],
    spend: [400, 380, 350, 320, 300, 280, 250, 220, 200, 180, 160, 140],
    forecast: [100, 110, 130, 160, 200, 250, 310, 380, 460, 550, 650, 780]
  };

  const views = viewsData;

  const renderMockUI = () => (
    <div className="w-full relative h-[450px] md:h-[650px] flex rounded-[2rem] md:rounded-[3rem] bg-gray-50 border border-gray-200 shadow-[0_50px_100px_rgba(5,16,90,0.1)] overflow-hidden p-1.5 mt-6 lg:mt-0">
       <div className="flex-1 flex flex-col min-w-0">
          {/* Browser Top Bar */}
          <div className="h-10 md:h-14 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center px-4 md:px-6 justify-between z-20 mx-1.5 mt-1.5 rounded-t-[1.5rem] md:rounded-t-[2.5rem]">
             <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-400" />
                <div className="w-2 h-2 rounded-full bg-amber-400" />
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
             </div>
             <div className="hidden sm:flex px-4 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-[8px] font-black text-gray-400 tracking-widest uppercase items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                HTTPS://CORE.WIPFIN.ENGINE
             </div>
             <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center">
                   <Activity className="w-3 h-3 text-gray-300" />
                </div>
             </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="flex-1 p-4 md:p-6 flex flex-col gap-4 md:gap-5 overflow-hidden bg-white/50 backdrop-blur-sm mx-1.5 mb-1.5 rounded-b-[1.5rem] md:rounded-b-[2.5rem]"
            >
               {/* Internal Dashboard Header */}
               <div className="flex justify-between items-end">
                  <div>
                     <p className="text-[7px] font-black text-blue-600 uppercase tracking-[0.4em] mb-1">Live Sovereign Output</p>
                     <h3 className="text-xl md:text-3xl font-black text-[#05105A] tracking-tighter leading-none italic">{views[activeTab].value}</h3>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white shadow-sm border border-gray-100">
                     <div className={`w-1.5 h-1.5 rounded-full ${views[activeTab].trend.startsWith('+') ? 'bg-emerald-500' : 'bg-blue-500'} animate-pulse`} />
                     <p className="text-[9px] font-black text-[#05105A]">{views[activeTab].trend}</p>
                  </div>
               </div>

               {/* Main Chart Area */}
               <div className="flex-1 bg-white rounded-[1.5rem] md:rounded-[2rem] border border-gray-100 shadow-xl p-4 md:p-6 flex flex-col relative overflow-hidden">
                  <div className="flex justify-between items-center mb-4 md:mb-6">
                     <h4 className="text-[8px] font-black text-[#05105A] uppercase tracking-widest">Global Variance Sync</h4>
                     <div className="flex gap-1">
                        {['1D', '1W', '1M', '1Y'].map(t => (
                           <div key={t} className={`px-1.5 py-0.5 rounded-md text-[7px] font-black ${t === '1M' ? 'bg-[#05105A] text-white' : 'text-gray-300'}`}>{t}</div>
                        ))}
                     </div>
                  </div>

                  {/* Bar Visualization */}
                  <div className="flex-1 flex items-end gap-1 px-1 relative h-full min-h-[100px] md:min-h-[180px]">
                    {chartData[activeTab].map((val, i) => (
                      <motion.div 
                        key={`${activeTab}-${i}`}
                        initial={{ height: 0 }}
                        animate={{ height: `${(val / Math.max(...chartData[activeTab])) * 100}%` }}
                        transition={{ duration: 1.5, delay: i * 0.05, ease: "circOut" }}
                        className={`flex-1 rounded-t-md md:rounded-t-lg ${views[activeTab].color} relative group/bar`}
                      >
                         <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/bar:opacity-100 transition-opacity rounded-t-md md:rounded-t-lg" />
                         <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-[#05105A] text-white rounded-md text-[7px] font-black opacity-0 group-hover/bar:opacity-100 transition-opacity shadow-lg z-20 pointer-events-none">
                            {val}M
                         </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex justify-between text-[7px] font-black text-gray-200 mt-4 pt-3 border-t border-gray-50 uppercase tracking-widest">
                    {["Q1 Output", "Q2 Output", "Q3 Output", "Q4 Output"].map(q => <span key={q}>{q}</span>)}
                  </div>
               </div>

               {/* Secondary Content Row */}
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-[#05105A] rounded-[1.2rem] md:rounded-[1.5rem] text-white relative overflow-hidden group hover:scale-[1.02] transition-transform">
                     <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl -mr-8 -mt-8" />
                     <p className="text-[7px] font-black uppercase text-blue-400 tracking-[0.2em] mb-2">Autonomous Node</p>
                     <div className="flex items-center justify-between">
                        <h5 className="text-[13px] md:text-lg font-black italic">SECURE</h5>
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                     </div>
                  </div>
                  <div className="p-4 bg-blue-600 rounded-[1.2rem] md:rounded-[1.5rem] text-white relative overflow-hidden group hover:scale-[1.02] transition-transform">
                     <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8" />
                     <p className="text-[7px] font-black uppercase text-blue-100 tracking-[0.2em] mb-2">System Latency</p>
                     <div className="flex items-center justify-between">
                        <h5 className="text-[13px] md:text-lg font-black italic">0.24ms</h5>
                        <Zap className="w-3.5 h-3.5 text-white" />
                     </div>
                  </div>
               </div>

               {/* Activity Feed */}
               <div className="mt-1 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                     <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                     <p className="text-[7px] font-black text-gray-400 uppercase tracking-widest italic truncate max-w-[100px] md:max-w-none">Live Processing Hub Connected</p>
                  </div>
                  <div className="px-2 py-0.5 rounded-full bg-gray-100 border border-gray-200 shrink-0">
                     <p className="text-[6px] font-black text-gray-400 uppercase">Audit Trail: 0XF2...91A</p>
                  </div>
               </div>

            </motion.div>
          </AnimatePresence>
       </div>
    </div>
  );

  return (
    <section className="py-12 md:py-24 bg-white overflow-hidden relative" id="platform">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-50/50 blur-[140px] -z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10 lg:gap-20 relative z-10">
        
        {/* Left Side: Content & Tabs */}
        <div className="flex-1 w-full lg:max-w-lg text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-6 block">Control Center // Wipfin</span>
            <h2 className="text-2xl md:text-4xl font-black text-[#05105A] mb-8 md:mb-10 leading-[0.9] tracking-tighter uppercase italic">
              Unified <br/> <span className="text-blue-600 non-italic">Sovereignty.</span>
            </h2>
            <p className="text-base md:text-lg text-gray-400 mb-10 md:mb-12 font-light leading-relaxed max-w-md border-l-2 border-gray-100 pl-6 md:pl-8">
              Absolute clarity over your global cash streams. Wipfin replaces spreadsheets with a real-time autonomous logic layer.
            </p>
            
            <div className="flex flex-col gap-4">
              {Object.keys(views).map((key) => (
                <div key={key} className="flex flex-col">
                  <button 
                    onMouseEnter={() => setActiveTab(key)}
                    onClick={() => setActiveTab(key)}
                    className={`text-left p-5 md:p-6 rounded-[2rem] md:rounded-[2rem] border transition-all duration-500 flex items-center justify-between ${
                      activeTab === key 
                      ? "bg-white border-blue-100 shadow-[0_20px_40px_-10px_rgba(5,16,90,0.1)] md:shadow-[0_30px_60px_-15px_rgba(5,16,90,0.1)] scale-100 z-10" 
                      : "bg-gray-50 border-transparent hover:bg-gray-100 md:scale-95 opacity-50"
                    }`}
                  >
                    <div className="flex items-center gap-4 md:gap-5">
                       <div className={`p-3 rounded-xl bg-white shadow-sm border border-gray-100 group-hover:scale-110 transition-transform`}>
                         {icons[views[key].iconType]}
                       </div>
                       <div>
                         <h4 className="text-base md:text-lg font-black text-[#05105A] leading-tight tracking-tight uppercase italic">{views[key].title}</h4>
                         <p className="text-[8px] md:text-[9px] font-black text-gray-400 mt-1 uppercase tracking-[0.2em]">{key === 'forecast' ? 'Predictive Mode' : 'Real-Time Sync'}</p>
                       </div>
                    </div>
                    {activeTab === key && (
                       <motion.div layoutId="arrow" className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0">
                          <ArrowUpRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
                       </motion.div>
                    )}
                  </button>
                  
                  {/* MOBILE ONLY: Accordion content rendered directly below active tab */}
                  <div className="lg:hidden">
                    <AnimatePresence>
                      {activeTab === key && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="overflow-hidden"
                        >
                          <div className="py-4">
                            {renderMockUI()}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Side: Mock UI Window (Desktop Only) */}
        <div className="hidden lg:flex flex-1 w-full">
           {renderMockUI()}
        </div>

      </div>
    </section>
  );
}
