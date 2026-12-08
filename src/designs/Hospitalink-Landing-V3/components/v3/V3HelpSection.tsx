"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { BlurReveal, Magnetic, ScrollStagger, StaggerItem } from "../shared/AnimationPrimitives";

/**
 * V3HelpSection — Elevated with staggered cinematic reveals and fluid motion.
 */
export function V3HelpSection() {
  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Illustration Area */}
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-square w-full max-w-lg mx-auto bg-[#FFF4E0] rounded-[3rem] overflow-hidden group">
              {/* Using a hospitality-themed illustration/image */}
              <Image
                src="/images/v3/help_team.png"
                alt="Hospitality Support"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Decorative Scribbles (Matching the image style) */}
              <svg className="absolute -top-10 -right-10 w-40 h-40 text-secondary-900/10 pointer-events-none" viewBox="0 0 100 100">
                <path d="M10,50 Q30,10 50,50 T90,50" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              <div className="absolute top-10 left-10 w-4 h-8 bg-[#2EA3D3] rounded-full rotate-12" />
            </div>
            
            {/* Floating Bubble Icon */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[15%] right-[5%] w-12 h-12 bg-[#F9D462] rounded-full flex items-center justify-center text-xl shadow-xl border-4 border-white"
            >
              ✍️
            </motion.div>
          </motion.div>

          {/* Right Side: Text Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <BlurReveal>
              <h2 className="text-4xl lg:text-5xl font-serif text-[#383227] leading-[1.1] mb-10">
                The complete platform for <br />
                <span className="italic">your property.</span>
              </h2>
            </BlurReveal>

            <ScrollStagger className="space-y-8">
              <StaggerItem>
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-900 flex items-center justify-center text-white shrink-0 mt-1 transition-transform group-hover:scale-110">
                    <span className="text-xl">✓</span>
                  </div>
                  <div className="flex flex-col items-center lg:items-start">
                    <h3 className="text-xl md:text-2xl font-bold text-[#383227] mb-3">Verified Employer Accounts</h3>
                    <p className="text-[#635D4D] font-medium leading-relaxed max-w-sm mx-auto lg:mx-0">
                      We provide full KYC validation and structured hiring workflows for Hotels, Resorts, and Restaurants.
                    </p>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 group">
                  <div className="w-12 h-12 rounded-2xl border-2 border-secondary-900 flex items-center justify-center text-secondary-900 shrink-0 mt-1 transition-transform group-hover:scale-110">
                    <span className="text-xl font-bold">!</span>
                  </div>
                  <div className="flex flex-col items-center lg:items-start">
                    <h3 className="text-xl md:text-2xl font-bold text-[#383227] mb-3">High-Volume Scalability</h3>
                    <p className="text-[#635D4D] font-medium leading-relaxed max-w-sm mx-auto lg:mx-0">
                      Designed to handle millions of applications and high concurrency without compromising on performance.
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </ScrollStagger>

            <BlurReveal delay={0.4}>
              <Magnetic strength={0.15}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-12 bg-secondary-900 text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-secondary-800 transition-all shadow-xl shadow-secondary-900/10 group"
                >
                  Get Help
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Magnetic>
            </BlurReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
