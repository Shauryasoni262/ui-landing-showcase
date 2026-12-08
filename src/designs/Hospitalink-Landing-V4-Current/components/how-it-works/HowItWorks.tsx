"use client";

import { ScrollReveal } from "../shared/AnimationPrimitives";
import { motion } from "framer-motion";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#EEF2FF] py-16 md:py-24 flex flex-col items-center w-full">
      <div className="max-w-[1200px] w-full px-4 md:px-8 text-center flex flex-col items-center relative">
          
          {/* Eyebrow Pill */}
          <ScrollReveal>
            <span className="inline-block border border-slate-300 text-slate-700 text-xs font-bold px-5 py-2 rounded-full mb-8">
              How it Works
            </span>
          </ScrollReveal>

          {/* Title */}
          <ScrollReveal>
            <h2 className="text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] font-medium text-slate-900 tracking-tight leading-[1.15] max-w-[950px] mb-20 select-text">
              How do we connect hospitality brands <br className="hidden md:block" />
              with{" "}
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 0.45, ease: easeOutExpo, delay: 0.02 }}
                className="bg-accent-500 text-white px-4 py-1.5 inline-block mt-2 shadow-sm rounded-none align-middle"
              >
                {"top-tier talent in a chill way?".split(" ").map((word, wordIndex, arr) => {
                  const prevWordsLength = arr.slice(0, wordIndex).reduce((acc, w) => acc + w.length, 0);
                  return (
                    <span key={wordIndex} className="inline-block whitespace-nowrap">
                      {word.split("").map((char, charIndex) => {
                        const charOffset = prevWordsLength + charIndex;
                        return (
                          <motion.span
                            key={charIndex}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.02 + charOffset * 0.01, duration: 0.06 }}
                            className="inline-block"
                          >
                            {char}
                          </motion.span>
                        );
                      })}
                      {wordIndex < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
                    </span>
                  );
                })}
              </motion.span>
            </h2>
          </ScrollReveal>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full max-w-[1000px]">
            
            {/* Card 1: Create account! */}
            <ScrollReveal delay={0.1}>
              <div className="flex flex-col items-center h-full group">
                
                {/* Graphic Display */}
                <div className="relative w-full max-w-[280px] aspect-[4/5] rounded-[32px] overflow-visible mb-8">
                  {/* Image blending into background */}
                  <div className="absolute inset-0 bg-[#E0E7FF] rounded-[32px] overflow-hidden shadow-inner group-hover:shadow-md transition-shadow">
                    <img
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400"
                      alt="Create account"
                      className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Overlay Tags */}
                  <div className="absolute top-8 -left-4 bg-white rounded-full px-3 py-1.5 flex items-center gap-2 shadow-md border border-slate-100 z-10">
                    <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-[8px] font-bold">1</div>
                    <span className="text-[10px] font-bold text-slate-800">Verified Chef Profile</span>
                  </div>
                  <div className="absolute bottom-10 -right-4 bg-white rounded-full px-3 py-1.5 flex items-center gap-2 shadow-md border border-slate-100 z-10">
                    <div className="w-4 h-4 rounded-full bg-[#F28C28] flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                    <span className="text-[10px] font-bold text-slate-800">Immediate Start</span>
                  </div>
                </div>

                {/* Title & Desc */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 select-text">Create an account</h3>
                <p className="text-slate-600 text-sm font-medium leading-relaxed select-text px-4">
                  Set up your hotel, restaurant, or candidate profile in 30 seconds. Choose your culinary background, certifications, or kitchen specialties.
                </p>
              </div>
            </ScrollReveal>

            {/* Card 2: Post opportunities */}
            <ScrollReveal delay={0.2}>
              <div className="flex flex-col items-center h-full group">
                
                {/* Graphic Display */}
                <div className="relative w-full max-w-[280px] aspect-[4/5] rounded-[32px] overflow-visible mb-8">
                  {/* Image blending into background */}
                  <div className="absolute inset-0 bg-[#E0E7FF] rounded-[32px] overflow-hidden shadow-inner group-hover:shadow-md transition-shadow">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
                      alt="Upload jobs"
                      className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Overlay Tags */}
                  <div className="absolute top-10 -right-4 bg-white rounded-full px-3 py-1.5 flex items-center gap-2 shadow-md border border-slate-100 z-10">
                    <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-white text-[8px] font-bold">★</div>
                    <span className="text-[10px] font-bold text-slate-800">Hiring for Hotels</span>
                  </div>
                </div>

                {/* Title & Desc */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 select-text">Post opportunities</h3>
                <p className="text-slate-600 text-sm font-medium leading-relaxed select-text px-4">
                  Detail your job opening—whether you need a head chef, guest receptionist, or mixologist. Highlight shift hours and pay scale.
                </p>
              </div>
            </ScrollReveal>

            {/* Card 3: Hire the perfect match */}
            <ScrollReveal delay={0.3}>
              <div className="flex flex-col items-center h-full group">
                
                {/* Graphic Display */}
                <div className="relative w-full max-w-[280px] aspect-[4/5] rounded-[32px] overflow-visible mb-8">
                  {/* Image blending into background */}
                  <div className="absolute inset-0 bg-[#E0E7FF] rounded-[32px] overflow-hidden shadow-inner group-hover:shadow-md transition-shadow">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
                      alt="Get employees"
                      className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Overlay Tags */}
                  <div className="absolute bottom-12 -left-6 bg-white rounded-full px-3 py-1.5 flex items-center gap-2 shadow-md border border-slate-100 z-10">
                    <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-[8px] font-bold">M</div>
                    <span className="text-[10px] font-bold text-slate-800">Restaurant Manager</span>
                  </div>
                  <div className="absolute top-10 -right-4 bg-white rounded-full px-3 py-1.5 shadow-md border border-slate-100 z-10">
                    <span className="text-[11px] font-bold text-[#F28C28]">$4,500.00</span>
                  </div>
                </div>

                {/* Title & Desc */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 select-text">Hire the perfect match</h3>
                <p className="text-slate-600 text-sm font-medium leading-relaxed select-text px-4">
                  Browse qualified candidates, chat instantly, and schedule interviews. Match with top hospitality professionals ready to elevate your guest experience.
                </p>
              </div>
            </ScrollReveal>

          </div>
      </div>
    </section>
  );
}
