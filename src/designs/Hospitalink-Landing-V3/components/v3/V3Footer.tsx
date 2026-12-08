"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Globe, Mail, Share2, MessageCircle, ArrowUpRight } from "lucide-react";

/**
 * V3 Footer — Premium & Bold
 */
export function V3Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-secondary-900 pt-20 lg:pt-32 pb-12 relative overflow-hidden border-t border-secondary-100">
      {/* Massive Brand Background Text */}
      <div className="absolute top-0 left-0 w-full text-[8rem] md:text-[15rem] lg:text-[25rem] font-bold text-secondary-900/[0.02] select-none pointer-events-none -translate-y-1/2 flex justify-center uppercase tracking-tighter">
        Spodia
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 lg:gap-16 mb-16 lg:mb-24">
          
          {/* Brand Column */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Image
              src="/brand/spodia-transparent-logo.png"
              alt="Spodia"
              width={120}
              height={32}
              className="h-8 w-auto object-contain mb-8"
              style={{ height: "auto" }}
            />
            <p className="text-secondary-500 font-medium leading-relaxed mb-8 max-w-xs">
              A fresh perspective on hospitality hiring. We connect the world's best properties with elite talent.
            </p>
            <div className="flex gap-4">
              {[Globe, Mail, Share2, MessageCircle].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: "#F28C28", borderColor: "#F28C28" }}
                  className="w-10 h-10 rounded-full border border-secondary-200 flex items-center justify-center text-secondary-400 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-lg font-bold mb-8 flex items-center justify-center md:justify-start gap-2">
              Solutions
              <div className="w-8 h-px bg-[#F28C28]" />
            </h4>
            <ul className="space-y-4 w-full">
              {["Instant Sourcing", "AI Matchmaking", "Talent Pools", "ATS Integration"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-secondary-600 hover:text-[#F28C28] transition-colors font-medium flex items-center justify-center md:justify-between group">
                    {item}
                    <ArrowUpRight className="w-4 h-4 opacity-0 md:group-hover:opacity-100 transition-all -translate-x-2 md:group-hover:translate-x-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-lg font-bold mb-8 flex items-center justify-center md:justify-start gap-2">
              Company
              <div className="w-8 h-px bg-[#F28C28]" />
            </h4>
            <ul className="space-y-4 w-full">
              {["About Us", "Our Vision", "Success Stories", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-secondary-600 hover:text-[#F28C28] transition-colors font-medium flex items-center justify-center md:justify-between group">
                    {item}
                    <ArrowUpRight className="w-4 h-4 opacity-0 md:group-hover:opacity-100 transition-all -translate-x-2 md:group-hover:translate-x-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left lg:col-span-1">
            <h4 className="text-lg font-bold mb-8 flex items-center justify-center md:justify-start gap-2">
              Newsletter
              <div className="w-8 h-px bg-[#F28C28]" />
            </h4>
            <p className="text-secondary-500 text-sm mb-6 font-medium">
              Join 5,000+ hospitality leaders receiving our weekly hiring insights.
            </p>
            <div className="w-full flex flex-col sm:flex-row gap-3 p-1 sm:bg-secondary-50 sm:border sm:border-secondary-200 rounded-2xl sm:focus-within:border-[#F28C28] transition-colors">
              <input 
                type="email" 
                placeholder="Email address"
                className="w-full bg-secondary-50 sm:bg-transparent border border-secondary-200 sm:border-none outline-none flex-1 px-4 py-3.5 sm:py-0 text-sm font-medium text-secondary-900 rounded-xl sm:rounded-none"
              />
              <button className="bg-[#F28C28] text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-[#d9771a] transition-all shadow-lg shadow-[#F28C28]/20 active:scale-95">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-secondary-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-secondary-500 text-sm font-medium">
            © {currentYear} World Choice Hotels Private Limited. All rights reserved.
          </div>
          <div className="flex gap-8 text-secondary-500 text-sm font-medium">
            <a href="#" className="hover:text-secondary-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-secondary-900 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

