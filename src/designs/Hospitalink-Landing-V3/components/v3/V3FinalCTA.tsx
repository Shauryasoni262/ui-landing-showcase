"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { BlurReveal, Magnetic, MouseParallax } from "../shared/AnimationPrimitives";

export function V3FinalCTA() {
  return (
    <section className="py-24 lg:py-40 px-5 relative overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 bg-[#383227] -z-20" />
      <motion.div 
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/2 -right-1/2 w-full h-full bg-[#1FA1D9]/20 blur-[120px] rounded-full -z-10" 
      />
      <motion.div 
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 270, 180, 90, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-[#F28C28]/20 blur-[120px] rounded-full -z-10" 
      />

      <div className="mx-auto max-w-7xl relative">
        <div className="bg-white/5 backdrop-blur-3xl rounded-[4rem] border border-white/10 p-12 lg:p-24 text-center relative overflow-hidden">
          
          {/* Floating Fragments (Mirroring Hero) */}
          <MouseParallax strength={40} className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-[10%] w-32 h-32 bg-primary-500/20 blur-3xl rounded-full" />
            <div className="absolute bottom-20 right-[15%] w-40 h-40 bg-accent-500/20 blur-3xl rounded-full" />
            
            {/* Small UI Card Fragment */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-1/4 right-10 hidden lg:block bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F28C28] flex items-center justify-center text-white font-bold">98%</div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white">Elite Match</div>
                  <div className="text-[10px] text-white/60">Executive Chef</div>
                </div>
              </div>
            </motion.div>
          </MouseParallax>

          <div className="relative z-10 max-w-3xl mx-auto">
            <BlurReveal>
              <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-bold uppercase tracking-widest mb-10">
                <Sparkles className="w-4 h-4 text-[#F28C28]" />
                Ready to elevate your team?
              </div>
            </BlurReveal>

            <BlurReveal delay={0.1}>
              <h2 className="text-5xl lg:text-8xl font-serif text-white leading-[1.1] mb-12">
                Join the future of <br />
                <span className="italic text-[#1FA1D9]">hospitality hiring.</span>
              </h2>
            </BlurReveal>

            <BlurReveal delay={0.2}>
              <p className="text-xl lg:text-2xl text-white/60 font-medium leading-relaxed mb-16">
                Start sourcing elite talent or find your dream property today. 
                Spodia is where top-tier professionals meet world-class hotels.
              </p>
            </BlurReveal>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Magnetic strength={0.2}>
                <a 
                  href="#get-started" 
                  className="w-full sm:w-auto bg-[#1FA1D9] text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-[#1bb8ff] transition-all shadow-2xl shadow-[#1FA1D9]/40 flex items-center justify-center gap-3 group"
                >
                  Get Started Now
                  <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                </a>
              </Magnetic>
              
              <Magnetic strength={0.1}>
                <a 
                  href="#demo" 
                  className="w-full sm:w-auto bg-white/10 text-white border border-white/20 px-10 py-5 rounded-full text-xl font-bold hover:bg-white/20 transition-all backdrop-blur-md"
                >
                  Book a Demo
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
