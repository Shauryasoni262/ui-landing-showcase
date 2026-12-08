"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { EMPLOYEE_STEPS, EMPLOYER_STEPS } from "../../data/landingData";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { LucideIcon } from "../shared/LucideIcon";
import type { StepItem } from "../../types/landing";

/**
 * How It Works — Animated Timeline using Framer Motion
 */
export function HowItWorks() {
  const [activeTab, setActiveTab] = useState<"employee" | "employer">("employee");
  const steps = activeTab === "employee" ? EMPLOYEE_STEPS : EMPLOYER_STEPS;
  
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Calculate line height based on scroll progress
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how-it-works" className="relative bg-secondary-50 py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header & Toggle */}
        <ScrollReveal className="flex flex-col items-center text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-secondary-900 tracking-tight mb-6">
            Simple steps to success
          </h2>
          <p className="text-xl text-secondary-600 mb-10 max-w-2xl">
            Whether you are looking to get hired or seeking top talent, Spodia simplifies the process.
          </p>

          {/* Animated Pill Toggle */}
          <div className="inline-flex rounded-full bg-white border border-secondary-200 p-1.5 shadow-sm">
            {(["employee", "employer"] as const).map((tab) => (
              <button
                key={tab}
                className={`relative px-8 py-3 rounded-full text-sm font-bold transition-colors duration-300 z-10 ${
                  activeTab === tab ? "text-white" : "text-secondary-500 hover:text-secondary-700"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "employee" ? "For Employees" : "For Employers"}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeHowTab"
                    className="absolute inset-0 bg-primary-500 rounded-full shadow-md -z-10"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div ref={containerRef} className="relative pt-10 pb-20">
          
          {/* Background Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1.5 bg-secondary-200 rounded-full md:-translate-x-1/2" />
          
          {/* Animated Fill Line */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 w-1.5 bg-[#F28C28] rounded-full md:-translate-x-1/2 origin-top"
            style={{ height: lineHeight }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-12 lg:gap-24 relative"
            >
              {steps.map((step, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div key={step.id} className={`flex flex-col md:flex-row items-start md:items-center w-full relative ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    
                    {/* Node on the timeline */}
                    <div className="absolute left-8 md:left-1/2 w-8 h-8 rounded-full bg-white border-4 border-[#F28C28] shadow-lg md:-translate-x-1/2 z-20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#F28C28]" />
                    </div>

                    {/* Content Card */}
                    <div className={`w-full md:w-1/2 pl-24 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                      <motion.div
                        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                        className="bg-white p-8 rounded-3xl border border-secondary-100 shadow-xl landing-card-glow relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-bl-full pointer-events-none" />
                        
                        <span className="text-5xl font-black text-secondary-100 absolute -top-2 right-4 pointer-events-none">
                          0{step.step}
                        </span>
                        
                        <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-6 border border-primary-100 text-primary-500 shadow-sm relative z-10">
                          <LucideIcon name={step.icon} className="w-7 h-7" />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-secondary-900 mb-3 relative z-10">
                          {step.title}
                        </h3>
                        <p className="text-secondary-600 text-lg leading-relaxed relative z-10">
                          {step.description}
                        </p>
                      </motion.div>
                    </div>

                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
