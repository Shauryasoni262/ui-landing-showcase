"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Zap } from "lucide-react";
import { BlurReveal, Magnetic, MouseParallax } from "../shared/AnimationPrimitives";

/**
 * V3HighlightSection — Elevated with layered parallax and cinematic reveals.
 */
export function V3HighlightSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#F28C28] relative overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] mx-0 sm:mx-5 mb-24">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-white/5 -skew-x-12 translate-x-1/2 pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Content */}
          <div className="lg:col-span-1 text-white relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-5 py-2 rounded-full border border-white/20 text-[12px] font-bold tracking-[0.1em] mb-8 uppercase"
            >
              Smart Matching Engine
            </motion.div>
            
            <BlurReveal delay={0.1}>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] mb-10">
                Hire elite teams with <br />
                <span className="relative inline-block text-[#FAF9F6]">
                  talent matching
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="absolute -bottom-2 left-0 h-2 bg-[#FAF9F6] rounded-full"
                    />
                </span>
              </h2>
            </BlurReveal>

            <BlurReveal delay={0.3} yOffset={10}>
              <p className="text-xl lg:text-2xl text-white/80 font-medium leading-relaxed max-w-xl mb-12 mx-auto lg:mx-0">
                Our engine scores candidates against your specific requirements based on skills, experience, and location preferences.
              </p>
            </BlurReveal>

            {/* Bottom Decoration */}
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm"
            >
              <Zap className="w-10 h-10 text-white fill-white/20" />
            </motion.div>
          </div>

          {/* Right Side: Floating Card with Parallax */}
          <MouseParallax strength={30} className="relative">
            {/* Card Dash Decorations */}
            <div className="absolute -left-10 top-1/2 -translate-y-1/2 flex flex-col gap-4">
              <motion.div 
                animate={{ height: [80, 100, 80] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-1.5 h-20 bg-white/40 rounded-full" 
              />
              <div className="w-1.5 h-12 bg-white/20 rounded-full" />
              <motion.div 
                animate={{ height: [96, 70, 96] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="w-1.5 h-24 bg-white/40 rounded-full" 
              />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl relative"
            >
              <div className="aspect-[4/3] relative group">
                <Image
                  src="/images/v3/hiring_dashboard.png"
                  alt="Smart Matching Engine"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Tool Overlay Elements */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-secondary-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-[10px] font-bold">98%</div>
                  <div>
                    <div className="text-[10px] font-bold text-secondary-900">Alex Rivera</div>
                    <div className="text-[8px] text-secondary-500">Executive Chef</div>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-secondary-900 text-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Live Match</span>
                </div>
              </div>
              
              <div className="p-6 lg:p-10">
                <div className="flex items-center justify-between gap-4 mb-6 border-b border-secondary-100 pb-6">
                  <h3 className="text-2xl font-serif text-[#383227]">Smart Match Engine</h3>
                  <Magnetic strength={0.2}>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-12 h-12 bg-[#F9D462] rounded-xl flex items-center justify-center text-[#383227] cursor-pointer shadow-lg shadow-[#F9D462]/20"
                    >
                      <ArrowUpRight className="w-6 h-6" />
                    </motion.div>
                  </Magnetic>
                </div>
                <p className="text-[#635D4D] font-medium leading-relaxed">
                  Reach out to candidates from top-tier culinary schools to seasoned executive management professionals worldwide.
                </p>
              </div>
            </motion.div>

            {/* Right Side Green Scribble Decoration */}
            <div className="absolute -right-8 top-1/4 w-16 h-24 text-[#93D381]/40 flex flex-col gap-2">
              <div className="w-full h-2 bg-current rounded-full rotate-[30deg]" />
              <div className="w-full h-2 bg-current rounded-full rotate-[30deg] translate-x-4" />
              <div className="w-full h-2 bg-current rounded-full rotate-[30deg]" />
            </div>
          </MouseParallax>

        </div>
      </div>
    </section>
  );
}
