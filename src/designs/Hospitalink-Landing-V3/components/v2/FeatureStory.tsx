"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import Image from "next/image";
import { Star, Check, Award } from "lucide-react";

export function FeatureStory() {
  return (
    <section className="relative py-12 md:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Content Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-center text-center lg:items-start lg:text-left">
            <ScrollReveal direction="right">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F28C28]/10 text-[#F28C28] font-bold text-[10px] md:text-xs uppercase tracking-widest mb-6 md:mb-8">
                <Award className="w-3.5 h-3.5 md:w-4 md:h-4" />
                The Spodia Standard
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-900 leading-[1.1] md:leading-[1.05] mb-6 md:mb-8 tracking-tight">
                Curated talent for <br className="hidden sm:block" />
                <span className="text-[#F28C28]">world-class</span> venues.
              </h2>
              <p className="text-base md:text-lg lg:text-xl text-secondary-500 leading-relaxed font-medium mb-8 md:mb-10 max-w-lg">
                We match verified professionals with your property's unique culture—moving beyond resumes to find extraordinary people.
              </p>
              
              <div className="space-y-4 md:space-y-6 w-full max-w-md lg:max-w-none flex flex-col items-center lg:items-start">
                {[
                  "Verified professional backgrounds",
                  "Skill-based matching algorithm",
                  "Direct connection to top-tier talent"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 md:gap-4 text-center lg:text-left">
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-secondary-900 flex items-center justify-center text-white shrink-0">
                      <Check className="w-3 md:w-4 h-3 md:h-4" />
                    </div>
                    <span className="text-sm md:text-base text-secondary-600 font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Image Grid Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative">
            <ScrollReveal className="relative flex justify-center lg:justify-end">
              
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-[#F28C28]/10 blur-[80px] md:blur-[100px] rounded-full pointer-events-none" />

              <div className="relative w-full max-w-full sm:max-w-[600px] md:max-w-[768px] lg:max-w-[540px] h-[350px] xs:h-[400px] sm:h-[500px] md:h-[600px] lg:h-[600px]">
                {/* Main Image */}
                <motion.div 
                  whileHover={{ scale: 1.015 }}
                  className="absolute inset-0 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl z-10 border-2 md:border-4 border-white"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1500"
                    alt="Hospitality professional"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/40 via-transparent to-transparent" />
                </motion.div>

                {/* Floating Card 1: Experience */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="absolute -bottom-4 -left-4 xs:-bottom-6 xs:-left-6 md:-left-10 z-20 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl border border-secondary-50 max-w-[180px] xs:max-w-[220px] md:max-w-[240px]"
                >
                  <div className="flex items-center gap-3 md:gap-4 mb-2 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-[#F28C28] flex items-center justify-center text-white font-black text-lg md:text-xl">
                      12
                    </div>
                    <div>
                      <div className="text-secondary-900 font-black leading-tight text-sm md:text-base">Years</div>
                      <div className="text-secondary-400 text-[10px] font-bold uppercase">Experience</div>
                    </div>
                  </div>
                  <p className="text-[10px] md:text-xs font-bold text-secondary-500 leading-tight">Average experience level of our senior candidates.</p>
                </motion.div>

                {/* Floating Card 2: Rating */}
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="absolute -top-4 -right-4 xs:-top-6 xs:-right-6 z-20 bg-secondary-900 text-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl max-w-[160px] xs:max-w-[200px]"
                >
                  <div className="flex gap-1 mb-2 md:mb-3">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-[#F28C28] text-[#F28C28]" />)}
                  </div>
                  <p className="text-[10px] md:text-xs font-bold leading-tight italic">"Spodia found us a Head Chef in just 48 hours."</p>
                </motion.div>

              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
