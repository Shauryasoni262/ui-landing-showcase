"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Button } from "@/components/ui";
import { ShieldCheck, Zap, CheckCircle2 } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem, Magnetic, TextReveal } from "../shared/AnimationPrimitives";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Premium Hero Section — Cinematic entrance with parallax depth,
 * word-by-word headline reveal, floating glassmorphic stat chips,
 * animated gradient mesh, and magnetic CTA buttons.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const smoothBgY = useSpring(bgY, { stiffness: 100, damping: 30 });

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative overflow-hidden pt-20 pb-8 md:pt-20 md:pb-16 lg:pt-24 lg:pb-20 min-h-[85vh] flex items-center bg-white"
    >
      <motion.div style={{ opacity }} className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

          {/* LEFT COLUMN */}
          <motion.div style={{ y: contentY }} className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left">
            <StaggerContainer staggerDelay={0.1}>

              {/* Eyebrow Badge */}
              <StaggerItem>
                <motion.div
                  className="inline-flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/80 backdrop-blur-xl border border-secondary-200/50 mb-6 md:mb-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] group relative overflow-hidden"
                  whileHover={{ y: -2, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                  
                  <div className="relative flex h-2 w-2">
                    <div className="animate-ping absolute inset-0 rounded-full bg-primary-400 opacity-40" />
                    <div className="relative rounded-full h-2 w-2 bg-primary-500" />
                  </div>
                  <span className="text-[9px] xs:text-[10px] md:text-[11px] font-bold text-secondary-800 uppercase tracking-[0.1em] flex items-center gap-1.5 whitespace-nowrap">
                    India&apos;s <span className="text-primary-600">#1</span> Hospitality Platform
                    <span className="hidden xs:block w-1 h-1 rounded-full bg-secondary-300" />
                    <span className="hidden xs:block text-secondary-400 font-semibold tracking-normal uppercase text-[9px]">2,000+ Brands Trust Us</span>
                  </span>
                </motion.div>
              </StaggerItem>

              {/* Headline with word reveal */}
              <StaggerItem>
                <h1 className="text-[2.5rem] xs:text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[5.5rem] font-bold tracking-tight text-secondary-900 leading-[1.1] md:leading-[1] mb-6 md:mb-8">
                  <div className="flex flex-col items-center lg:items-start gap-1 md:gap-2">
                    <TextReveal text="Hire better" delay={0.3} />
                    <span className="relative inline-block text-[#1FA1D9]">
                      <TextReveal text="Hospitality" delay={0.5} />
                      <motion.span
                        className="absolute -bottom-1 md:-bottom-2 left-0 h-[4px] sm:h-[6px] lg:h-[8px] bg-[#F28C28] rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1, delay: 1.2, ease: easeOutExpo }}
                      />
                    </span>
                    <TextReveal text="Talent." delay={0.7} />
                  </div>
                </h1>
              </StaggerItem>

              {/* Subtext */}
              <StaggerItem>
                <motion.p
                  className="text-sm sm:text-base md:text-lg text-secondary-600 max-w-[500px] leading-relaxed font-medium mb-8 md:mb-10 mx-auto lg:mx-0 px-2 sm:px-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                >
                  The specialized platform for hotels, restaurants, and hospitality professionals. Faster hiring, better matches.
                </motion.p>
              </StaggerItem>

              {/* CTA Buttons */}
              <StaggerItem>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 w-full max-w-[400px] sm:max-w-none mb-10 md:mb-12 mx-auto lg:mx-0">
                  <Magnetic strength={0.15}>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex-1 sm:flex-initial">
                      <Button
                        size="lg"
                        className="h-12 md:h-14 px-8 md:px-10 text-sm md:text-base font-bold bg-[#1FA1D9] hover:bg-[#1989b8] text-white rounded-full shadow-lg shadow-[#1FA1D9]/20 transition-all w-full cursor-pointer"
                      >
                        Post a Job <span className="ml-2 text-lg">→</span>
                      </Button>
                    </motion.div>
                  </Magnetic>
                  <Magnetic strength={0.15}>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex-1 sm:flex-initial">
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-12 md:h-14 px-8 md:px-10 text-sm md:text-base font-bold border-2 border-secondary-100 text-secondary-700 hover:bg-secondary-50 hover:border-secondary-200 transition-all rounded-full w-full cursor-pointer"
                      >
                        Find Jobs
                      </Button>
                    </motion.div>
                  </Magnetic>
                </div>
              </StaggerItem>

              {/* Trust Indicators */}
              <StaggerItem>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-4 md:gap-x-10">
                  {[
                    { icon: <ShieldCheck className="w-3.5 h-3.5 md:w-4 md:h-4" />, label: "Verified Employers", color: "text-primary-500" },
                    { icon: <Zap className="w-3.5 h-3.5 md:w-4 md:h-4" />, label: "Smart Matching", color: "text-[#F28C28]" },
                    { icon: <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4" />, label: "Pre-screened", color: "text-green-500" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.4 + i * 0.1, duration: 0.5 }}
                    >
                      <span className={`${item.color} flex items-center`}>{item.icon}</span>
                      <span className="text-[10px] md:text-[11px] font-bold text-secondary-500 uppercase tracking-widest">{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </StaggerItem>

            </StaggerContainer>
          </motion.div>

          {/* RIGHT COLUMN — Hero Graphic with parallax */}
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="lg:col-span-6 relative mt-4 sm:mt-8 lg:mt-0 px-4 sm:px-0"
          >
            <FadeIn direction="right" delay={0.5} duration={1} className="relative">
              <div className="relative w-full h-[260px] xs:h-[320px] sm:h-[420px] md:h-[500px] lg:h-[600px]">
                {/* Soft glow behind banner */}
                <div className="absolute inset-0 scale-105 bg-gradient-to-br from-primary-200/10 via-transparent to-accent-200/5 blur-[60px] pointer-events-none" />

                {/* Banner image */}
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.015 }}
                  transition={{ duration: 0.6, ease: easeOutExpo }}
                >
                  <Image
                    src="/hero/spodia-hero-dashboard.png"
                    alt="Spodia Dashboard"
                    fill
                    className="object-contain object-center lg:object-right"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                  />
                </motion.div>
              </div>
            </FadeIn>
          </motion.div>

        </div>
      </motion.div>

    </section>
  );
}
