"use client";

import { Button } from "@/components/ui";
import { motion } from "framer-motion";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  return (
    <section id="hero" className="relative bg-white pt-24 pb-12 overflow-hidden flex flex-col items-center">
      {/* Container */}
      <div className="max-w-[1200px] w-full px-5 text-center flex flex-col items-center relative z-10">
        
        {/* Title */}
        <h1 className="text-[2.15rem] xs:text-[2.5rem] sm:text-[3rem] md:text-[3.75rem] lg:text-[4.25rem] xl:text-[4.5rem] font-medium text-slate-900 tracking-tight leading-[1.15] max-w-[1100px] mb-6 select-text">
          <span className="sr-only">Find Your Next Opportunity in Hospitality, Tourism &amp; Travel - </span>
          {/* Identify (Fade In) */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
            className="inline-block align-middle"
          >
            Identify{" "}
          </motion.span>{" "}
          
          {/* Exceptional (Left-to-Right Mask) */}
          <motion.span
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
            animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
            transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.05 }}
            className="bg-accent-500 text-white px-4 sm:px-6 py-0.5 sm:py-1.5 rounded-none inline-block shadow-sm whitespace-nowrap align-middle"
          >
            Exceptional
          </motion.span>{" "}
          
          <br />
          
          {/* Candidates (Right-to-Left Mask) */}
          <motion.span
            initial={{ clipPath: "inset(0 0 0 100%)", opacity: 0 }}
            animate={{ clipPath: "inset(0 0 0 0%)", opacity: 1 }}
            transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.2 }}
            className="bg-accent-500 text-white px-4 sm:px-6 py-0.5 sm:py-1.5 rounded-none inline-block shadow-sm whitespace-nowrap align-middle"
          >
            Candidates
          </motion.span>{" "}
          
          {/* Within Minutes! (Fade In) */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.35 }}
            className="inline-block align-middle"
          >
            Within Minutes!
          </motion.span>
        </h1>

        {/* Subtext */}
        <p className="text-slate-500 text-sm sm:text-base md:text-lg max-w-[650px] font-semibold mb-8 leading-relaxed select-text">
          Recruit quality talent without the drama. Focus on your business, let us find the people for you.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3 mb-10 flex-wrap justify-center">
          <Button
            variant="accent"
            size="lg"
            className="h-12 px-8 text-sm font-bold rounded-none shadow-md shadow-accent-500/10 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            onClick={() => window.location.href = "/jobs"}
          >
            Explore Hospitality Jobs
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-12 px-8 text-sm font-bold rounded-none border-slate-300 hover:bg-slate-50 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer text-slate-800"
            onClick={() => window.location.href = "/employer/register"}
          >
            Hire Talent
          </Button>
        </div>

        {/* Graphic Layout Section */}
        <div className="relative w-full max-w-[880px] mt-2 flex flex-col items-center">
          <img
            src="/images/hero-talent-2.png"
            alt="Hospitality Talent Pool"
            className="w-full h-auto object-contain drop-shadow-[0_10px_35px_rgba(0,0,0,0.05)] select-none pointer-events-none"
          />
          
          {/* Match with best employers text */}
          <p className="text-slate-400 text-[11px] sm:text-xs font-semibold tracking-wide mt-6 select-text mb-4">
            Match with some of the best employers out there
          </p>

          {/* Client Logos Strip (Infinite Horizontal Marquee) */}
          <div className="w-full overflow-hidden border-t border-slate-100/80 pt-6 relative before:absolute before:left-0 before:top-0 before:h-full before:w-16 before:bg-gradient-to-r before:from-white before:to-transparent before:z-10 after:absolute after:right-0 after:top-0 after:h-full after:w-16 after:bg-gradient-to-l after:from-white after:to-transparent after:z-10 mt-2">
            <div className="animate-marquee flex items-center gap-x-16 md:gap-x-24 py-2">
              {/* First Logo Set */}
              <div className="flex items-center gap-x-16 md:gap-x-24 shrink-0">
                {/* LE */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <span className="font-extrabold text-lg tracking-widest uppercase italic">LE</span>
                </div>
                {/* arktico */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 20h18L12 4z" />
                    <path d="M12 9l-4 7h8z" fill="currentColor" fillOpacity="0.1" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight">arktico</span>
                </div>
                {/* EpicDev */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight">EpicDev</span>
                </div>
                {/* TEAMTALK */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <circle cx="9" cy="10" r="1" fill="currentColor" />
                    <circle cx="15" cy="10" r="1" fill="currentColor" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight uppercase">TeamTalk</span>
                </div>
                {/* ExDone */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight">ExDone</span>
                </div>
                {/* SlabSpace */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                    <line x1="16" y1="3" x2="16" y2="21" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight">SlabSpace</span>
                </div>
              </div>

              {/* Duplicate Set for Infinite Loop */}
              <div className="flex items-center gap-x-16 md:gap-x-24 shrink-0">
                {/* LE */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <span className="font-extrabold text-lg tracking-widest uppercase italic">LE</span>
                </div>
                {/* arktico */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 20h18L12 4z" />
                    <path d="M12 9l-4 7h8z" fill="currentColor" fillOpacity="0.1" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight">arktico</span>
                </div>
                {/* EpicDev */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight">EpicDev</span>
                </div>
                {/* TEAMTALK */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <circle cx="9" cy="10" r="1" fill="currentColor" />
                    <circle cx="15" cy="10" r="1" fill="currentColor" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight uppercase">TeamTalk</span>
                </div>
                {/* ExDone */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight">ExDone</span>
                </div>
                {/* SlabSpace */}
                <div className="flex items-center gap-1.5 text-slate-350 hover:text-slate-500 transition-colors select-none">
                  <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                    <line x1="16" y1="3" x2="16" y2="21" />
                  </svg>
                  <span className="font-bold text-sm tracking-tight">SlabSpace</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
