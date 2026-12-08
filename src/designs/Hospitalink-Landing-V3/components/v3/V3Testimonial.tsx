"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Quote, Plus } from "lucide-react";
import { useRef } from "react";
import { BlurReveal, Magnetic } from "../shared/AnimationPrimitives";

/**
 * V3Testimonial — Elevated with sticky scroll storytelling and parallax depth.
 */
export function V3Testimonial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, typeof window !== 'undefined' && window.innerWidth < 768 ? -50 : -100]);
  const textY = useTransform(scrollYProgress, [0, 1], [typeof window !== 'undefined' && window.innerWidth < 768 ? 20 : 50, typeof window !== 'undefined' && window.innerWidth < 768 ? -20 : -50]);

  return (
    <section ref={containerRef} className="pt-20 lg:pt-40 pb-12 lg:pb-20 bg-white overflow-hidden relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-start">
          
          {/* Left Side: Featured Card (Sticky-ish Parallax) */}
          <div className="relative lg:sticky lg:top-32">
            <motion.div
              style={{ y: imageY }}
              className="bg-[#383227] rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-12 relative overflow-hidden shadow-2xl"
            >
              {/* Rays Decoration */}
              <div className="absolute top-1/4 -left-4 flex flex-col gap-2">
                <div className="w-8 h-1.5 bg-[#F28C28] rounded-full rotate-[-30deg]" />
                <div className="w-12 h-1.5 bg-[#F28C28] rounded-full rotate-[-30deg]" />
                <div className="w-10 h-1.5 bg-[#F28C28] rounded-full rotate-[-30deg]" />
              </div>

              {/* Inner Orange Card with Image */}
              <div className="relative aspect-[4/5] bg-[#F28C28] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden mb-6 md:mb-8 shadow-2xl group">
                <Image
                  src="/images/v3/testimonial_featured.png"
                  alt="Featured Leader"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                {/* Plus Icon Overlay */}
                <Magnetic strength={0.2}>
                  <div className="absolute top-4 md:top-6 right-4 md:right-6 w-10 h-10 md:w-12 md:h-12 bg-[#F28C28] rounded-xl flex items-center justify-center text-white shadow-lg border border-white/20 cursor-pointer">
                    <Plus className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                </Magnetic>
              </div>

              {/* Name and Info Area */}
              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-1">Narayan Gautam</h3>
                  <div className="w-16 md:w-24 h-px bg-[#F28C28] my-2 md:my-3" />
                  <p className="text-xs md:text-sm text-white/60 font-medium leading-relaxed">
                    Managing Director <br />
                    World Choice Hotels
                  </p>
                </div>
                <Magnetic strength={0.3}>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl border border-white/20 flex items-center justify-center text-white hover:bg-[#F28C28] hover:border-[#F28C28] transition-all cursor-pointer"
                  >
                    <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6" />
                  </motion.div>
                </Magnetic>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Quote Content */}
          <motion.div style={{ y: textY }} className="relative pt-8 lg:pt-24 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Main Headline Quote */}
            <BlurReveal>
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif text-[#383227] leading-[1.1] mb-8 md:mb-12 relative">
                “ Complete <span className="relative inline-block text-[#F28C28]">
                  oversight
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute -bottom-1 left-0 h-1.5 md:h-2 bg-[#F28C28]/20 rounded-full"
                  />
                </span> <br />
                of our hiring ”
              </h2>
            </BlurReveal>

            {/* Author Attribution */}
            <BlurReveal delay={0.2}>
              <div className="flex items-center justify-center lg:justify-start gap-6 mb-12 group">
                <Magnetic strength={0.2}>
                  <div className="relative cursor-pointer">
                    {/* Starburst Shape Decoration */}
                    <div className="absolute inset-0 bg-[#F28C28] rounded-full scale-125 animate-pulse opacity-20" />
                    <div className="w-20 h-20 rounded-full overflow-hidden relative border-2 border-white shadow-xl transition-transform group-hover:scale-110">
                      <Image
                        src="/images/v3/testimonial_author.png"
                        alt="Author"
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                  </div>
                </Magnetic>
                <div>
                  <h4 className="text-xl font-bold text-secondary-900 mb-1">
                    Narayan Gautam
                  </h4>
                  <p className="text-secondary-500 font-medium italic">MD, World Choice Hotels</p>
                </div>
              </div>
            </BlurReveal>

            {/* Quote Text */}
            <div className="space-y-8 max-w-lg relative mx-auto lg:mx-0">
              <BlurReveal delay={0.3} yOffset={10}>
                <p className="text-xl text-[#635D4D] font-medium leading-relaxed italic border-l-0 lg:border-l-4 border-[#F28C28] lg:pl-8 py-2">
                  “ The Admin and Employer modules are the backbone of our system control, enabling us to manage millions of applications with enterprise-level security. ”
                </p>
              </BlurReveal>
              
              <BlurReveal delay={0.4} yOffset={10}>
                <p className="text-lg text-[#635D4D] font-medium leading-relaxed lg:pl-9">
                  Spodia has become our core technical reference for hospitality hiring, providing complete system oversight and structured moderation workflows.
                </p>
              </BlurReveal>

              {/* Floating Quote Icon */}
              <motion.div 
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -right-12 top-0 w-20 h-20 bg-[#FAF9F6] rounded-[2rem] flex items-center justify-center shadow-xl z-[-1] opacity-50"
              >
                <Quote className="w-10 h-10 text-[#F28C28] fill-[#F28C28]/10" />
              </motion.div>
            </div>

            {/* Bottom Decoration: Leaves */}
            <div className="absolute -bottom-40 -right-20 opacity-10 pointer-events-none select-none">
              <svg width="300" height="300" viewBox="0 0 200 200" className="text-[#F28C28]">
                <path d="M100,10 Q120,40 100,70 Q80,40 100,10" fill="currentColor" />
                <path d="M100,70 Q140,100 100,130 Q60,100 100,70" fill="currentColor" opacity="0.6" />
                <path d="M100,130 Q120,160 100,190 Q80,160 100,130" fill="currentColor" opacity="0.3" />
              </svg>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
