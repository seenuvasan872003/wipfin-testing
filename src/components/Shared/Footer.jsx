import { MapPin, Mail, PhoneCall, Shield } from "lucide-react";
import footerData from "@/data/Shared/footer.json";
import Link from "next/link";

export default function FooterModern() {
  return (
    <footer className="bg-[#05105A] text-white pt-16 pb-10 border-t border-white/10 relative overflow-hidden">

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-blue-400/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 lg:gap-6 mb-16">

          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-7 rounded-full bg-linear-to-tr from-blue-500 to-indigo-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Shield className="w-3.5 h-3.5 text-white" fill="white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Wip<span className="text-blue-400">fin</span>
              </span>
            </div>
            <p className="text-blue-100/60 text-[13px] leading-relaxed max-w-sm mb-6">
              The autonomous finance department. Wipfin replaces manual data entry and disjointed spreadsheets with real-time AI logic.
            </p>
            <div className="flex flex-col gap-3">
              <a href={`mailto:${footerData.contactInfo.email}`} className="flex items-center gap-2.5 text-[13px] text-blue-100/60 hover:text-white transition-colors w-max group">
                <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors"><Mail className="w-3.5 h-3.5" /></div>
                {footerData.contactInfo.email}
              </a>
              <div className="flex items-center gap-2.5 text-[13px] text-blue-100/60 w-max">
                <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center"><MapPin className="w-3.5 h-3.5" /></div>
                Global Offices: {footerData.contactInfo.offices}
              </div>
              <div className="flex items-center gap-2.5 text-[13px] text-blue-100/60 w-max">
                <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center"><PhoneCall className="w-3.5 h-3.5" /></div>
                Phone: {footerData.contactInfo.phone}
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-5 border-l-2 border-blue-400 pl-2">Company</h4>
            <ul className="space-y-3 text-[13px] font-medium">
              {footerData.company.map(item => {
                let url = "#";
                if (item === "Home") url = "/";
                if (item === "About Us") url = "/about-us";
                if (item === "Blog") url = "/blog";
                if (item === "Automation") url = "/automation";
                if (item === "Services") url = "/#services";

                return (
                  <li key={item}>
                    <Link href={url} className="flex items-center text-blue-100/60 hover:text-blue-300 hover:translate-x-1.5 transition-all duration-300 group">
                      <span className="w-1 h-1 rounded-full bg-blue-400/0 group-hover:bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-5 border-l-2 border-cyan-400 pl-2">Services</h4>
            <ul className="space-y-3 text-[13px] font-medium">
              {footerData.services.map(item => (
                <li key={item}>
                  <a href="/#services" className="flex items-center text-blue-100/60 hover:text-cyan-400 hover:translate-x-1.5 transition-all duration-300 group">
                    <span className="w-1 h-1 rounded-full bg-cyan-400/0 group-hover:bg-cyan-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-5 border-l-2 border-indigo-400 pl-2">Support</h4>
            <ul className="space-y-3 text-[13px] font-medium">
              {footerData.support.map(item => {
                let url = "#";
                if (item === "Contact") url = "/contact";

                return (
                  <li key={item}>
                    <Link href={url} className="flex items-center text-blue-100/60 hover:text-indigo-400 hover:translate-x-1.5 transition-all duration-300 group">
                      <span className="w-1 h-1 rounded-full bg-indigo-400/0 group-hover:bg-indigo-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-5 pt-6 border-t border-white/10 text-[9px] text-blue-100/40 font-bold tracking-[0.2em] uppercase">
          <p>© 2026 WIPFIN. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            Operational
          </div>
        </div>

      </div>
    </footer>
  );
}
