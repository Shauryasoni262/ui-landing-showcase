"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, CheckCircle, Star } from "lucide-react";
import { Magnetic, MouseParallax, BlurReveal, TextReveal } from "../shared/AnimationPrimitives";

/**
 * V3Hero — Elevated with cinematic motion, character-reveal headlines, and layered depth.
 */
export function V3Hero() {
  return (
    <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#FAF9F6]">
      {/* Background blobs for texture */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-0 w-[50%] h-[70%] bg-gradient-to-bl from-[#E8F3EE] to-transparent rounded-bl-full -z-10 blur-[120px] opacity-40" 
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          x: [0, -40, 0],
          y: [0, -50, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 left-0 w-[40%] h-[50%] bg-gradient-to-tr from-[#FFF4E0] to-transparent rounded-tr-full -z-10 blur-[120px] opacity-40" 
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Left Side: Text Content */}
          <div className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
            <BlurReveal delay={0.1}>
              <div className="inline-block px-5 py-2 rounded-full border border-[#D1CEC5] text-[12px] font-bold tracking-[0.1em] text-[#635D4D] mb-8 uppercase bg-white/50 backdrop-blur-sm shadow-sm">
                The Future of Hospitality Hiring
              </div>
            </BlurReveal>
            
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif font-medium text-[#383227] leading-[1.1] md:leading-[0.95] mb-10 tracking-tight">
              <TextReveal text="Hire better" delay={0.2} /> <br />
              <span className="text-[#1FA1D9]">
                <TextReveal text="Hospitality" delay={0.5} />
              </span> <br />
              <span className="italic">
                <TextReveal text="Talent." delay={0.8} />
              </span>
            </h1>

            <div className="flex flex-col md:flex-row items-center lg:items-start gap-8 lg:gap-12">
              <Magnetic strength={0.3}>
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 }}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#383227] flex items-center justify-center text-white hover:bg-secondary-800 transition-all group shadow-2xl"
                >
                  <ArrowDown className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-y-2 transition-transform" />
                </motion.button>
              </Magnetic>

              <BlurReveal delay={0.9} yOffset={10}>
                <p className="text-base md:text-lg lg:text-xl text-[#635D4D] max-w-sm font-medium leading-relaxed mx-auto lg:mx-0">
                  Connecting 500,000+ hospitality professionals with elite properties through a data-driven matching engine.
                </p>
              </BlurReveal>
            </div>
          </div>          {/* Right Side: Tilted Image Cards with Cursor Parallax */}
          <MouseParallax strength={40} className="relative h-[520px] sm:h-[680px] lg:h-[700px] w-full mt-12 lg:mt-0 max-w-[550px] lg:max-w-none mx-auto">
            
            {/* UI Fragment 1: Match Score */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 40 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute top-[12%] -left-4 sm:left-0 z-40 bg-white/90 backdrop-blur-md px-3 md:px-5 py-2 md:py-3 rounded-xl md:rounded-2xl shadow-2xl border border-white/50 flex items-center gap-2 md:gap-3"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-xs md:text-sm">96</div>
              <div>
                <div className="text-[10px] md:text-[11px] font-bold text-secondary-900">Perfect Match</div>
                <div className="text-[8px] md:text-[9px] text-secondary-500">Executive Chef Role</div>
              </div>
            </motion.div>

            {/* UI Fragment 2: Verification Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 1.2, type: "spring" }}
              className="absolute bottom-[25%] right-0 z-40 bg-[#1FA1D9] text-white px-3 md:px-5 py-1.5 md:py-2.5 rounded-full shadow-2xl flex items-center gap-1.5 md:gap-2"
            >
              <CheckCircle className="w-3 h-3 md:w-4 md:h-4 fill-white text-[#1FA1D9]" />
              <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-wider">KYC Verified</span>
            </motion.div>

            {/* Card 1 (Top Left) - Tilted Yellow */}
            <motion.div
              initial={{ opacity: 0, rotate: -15, y: 40 }}
              animate={{ opacity: 1, rotate: -8, y: 0 }}
              transition={{ delay: 0.4 }}
              className="absolute top-0 left-0 md:left-[10%] w-[160px] sm:w-[220px] lg:w-[260px] aspect-[4/5] bg-[#F9D462] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl z-20 group"
            >
              <Image
                src="/images/v3/hero_chef.png"
                alt="Hospitality Professional"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 160px, 260px"
              />
            </motion.div>

            {/* Card 2 (Bottom Center) - Large Purple */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200px] sm:w-[260px] lg:w-[300px] aspect-[4/5] bg-[#A488EE] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl z-30 group"
            >
              <Image
                src="/images/v3/hero_concierge.png"
                alt="Hospitality Talent"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 200px, 300px"
              />
            </motion.div>

            {/* Card 3 (Right) - Green Tilted */}
            <motion.div
              initial={{ opacity: 0, rotate: 15, y: 40 }}
              animate={{ opacity: 1, rotate: 10, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute top-[8%] right-0 md:right-[5%] w-[140px] sm:w-[190px] lg:w-[240px] aspect-[4/5] bg-[#93D381] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-2xl z-10 group"
            >
              <Image
                src="/images/v3/help_team.png"
                alt="Service Professional"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 140px, 240px"
              />
            </motion.div>

            {/* Decorative Stars */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute top-[5%] right-[25%] text-2xl md:text-4xl text-[#F9D462] z-40"
            >
              ✦
            </motion.div>
            
            {/* UI Fragment 3: Floating Star Rating */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="absolute bottom-[10%] left-0 bg-white px-3 md:px-4 py-1.5 md:py-2 rounded-full shadow-2xl border border-secondary-100 flex items-center gap-1 md:gap-1.5 z-40"
            >
              <Star className="w-2.5 md:w-3.5 h-2.5 md:h-3.5 text-[#F9D462] fill-[#F9D462]" />
              <span className="text-[9px] md:text-[11px] font-bold text-secondary-900">4.9/5 Rating</span>
            </motion.div>

            {/* Scribble Decoration */}
            <svg 
              className="absolute -bottom-10 left-0 w-64 h-32 text-[#383227]/10 -z-10"
              viewBox="0 0 200 100" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round"
            >
              <path d="M10,50 Q40,10 70,50 T130,50 T190,50" />
            </svg>
          </MouseParallax>
        </div>
      </div>
    </section>
  );
}
