"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { Button } from "@/components/ui";
import { Check, ArrowRight } from "lucide-react";
import Image from "next/image";

export function EditorialCTA() {
  return (
    <section className="relative py-12 md:py-20 lg:py-24 overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left: Content */}
          <div className="w-full lg:w-[55%] text-center lg:text-left">
            <ScrollReveal direction="left">
              <span className="inline-block px-3 py-1 rounded-full bg-[#F28C28]/10 text-[#F28C28] font-bold text-xs tracking-wider mb-5">
                JOIN THE ELITE
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary-900 mb-6 leading-[1.1] tracking-tight">
                Ready to elevate your <br/>
                <span className="text-[#F28C28]">hospitality team?</span>
              </h2>
              
              <p className="text-base sm:text-lg text-secondary-500 mb-8 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Connect with the world's most prestigious properties and source top-tier talent without the traditional friction.
              </p>

              <div className="flex flex-col items-center lg:items-start gap-4 mb-10 w-full">
                <Button
                  size="lg"
                  className="h-14 px-8 text-base font-bold bg-[#F28C28] text-white hover:bg-secondary-900 rounded-full shadow-lg shadow-[#F28C28]/20 transition-all group flex items-center justify-center gap-2"
                >
                  Start Hiring Today
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <div className="flex flex-row flex-wrap items-center justify-center lg:justify-start text-[10px] sm:text-xs font-bold text-secondary-400 gap-4 sm:gap-6 w-full">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#F28C28]" strokeWidth={3} />
                    Free Trial Available
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#F28C28]" strokeWidth={3} />
                    No Credit Card Required
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Refined Visual */}
          <div className="relative w-full lg:w-[45%] h-[350px] sm:h-[450px]">
            <ScrollReveal direction="right" className="h-full">
              <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200"
                  alt="Hospitality Success"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Floating Badge - Integrated more cleanly */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-secondary-100 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest">Success</p>
                    <p className="text-secondary-900 font-bold text-xs">Role Filled</p>
                  </div>
                </motion.div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
