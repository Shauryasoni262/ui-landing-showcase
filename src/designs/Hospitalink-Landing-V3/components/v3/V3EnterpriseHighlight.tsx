"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { BlurReveal, Magnetic, MouseParallax } from "../shared/AnimationPrimitives";

/**
 * V3EnterpriseHighlight — Blue version elevated with cinematic motion and depth.
 */
export function V3EnterpriseHighlight() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-[#1FA1D9] to-[#157199] relative overflow-hidden rounded-3xl sm:rounded-[3rem] mx-0 sm:mx-5 mb-24 shadow-2xl">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-white/5 -skew-x-12 translate-x-1/2 pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Floating Card with Mirrored Parallax */}
          <MouseParallax strength={-30} className="relative lg:order-1 order-2">
            {/* Card Dash Decorations */}
            <div className="absolute -right-10 top-1/2 -translate-y-1/2 flex flex-col gap-4">
              <motion.div 
                animate={{ height: [60, 90, 60] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-1.5 h-20 bg-white/40 rounded-full" 
              />
              <div className="w-1.5 h-12 bg-white/20 rounded-full" />
              <motion.div 
                animate={{ height: [80, 50, 80] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="w-1.5 h-24 bg-white/40 rounded-full" 
              />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: -50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl relative"
            >
              <div className="aspect-[4/3] relative group">
                <Image
                  src="/images/v3/hiring_dashboard.png" 
                  alt="Enterprise Admin Control"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Tool Overlay Elements */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-secondary-100 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#1FA1D9]" />
                  <div>
                    <div className="text-[10px] font-bold text-secondary-900">Audit Logs</div>
                    <div className="text-[8px] text-secondary-500">System Secure</div>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-secondary-900 text-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#1FA1D9] animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Enterprise Mode</span>
                </div>
              </div>
              
              <div className="p-6 lg:p-10">
                <div className="flex items-center justify-between gap-4 mb-6 border-b border-secondary-100 pb-6">
                  <h3 className="text-2xl font-serif text-[#383227]">Admin Module</h3>
                  <Magnetic strength={0.2}>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-12 h-12 bg-white border border-secondary-200 rounded-xl flex items-center justify-center text-[#383227] cursor-pointer shadow-lg"
                    >
                      <ArrowUpRight className="w-6 h-6" />
                    </motion.div>
                  </Magnetic>
                </div>
                <p className="text-[#635D4D] font-medium leading-relaxed">
                  Complete data visibility and moderation workflows for large-scale property management groups.
                </p>
              </div>
            </motion.div>
          </MouseParallax>

          {/* Right Side: Content */}
          <div className="lg:col-span-1 text-white relative z-10 lg:order-2 order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-5 py-2 rounded-full border border-white/20 text-[12px] font-bold tracking-[0.1em] mb-8 uppercase"
            >
              Enterprise Infrastructure
            </motion.div>
            
            <BlurReveal delay={0.1}>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] mb-10">
                Scale hiring across <br />
                <span className="relative inline-block text-[#FAF9F6]">
                  all properties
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
                Centralized control for hotel groups and large-scale hospitality operations with enterprise-grade security and analytics.
              </p>
            </BlurReveal>

            {/* Bottom Decoration */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
            >
              <ShieldCheck className="w-10 h-10 text-white" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
