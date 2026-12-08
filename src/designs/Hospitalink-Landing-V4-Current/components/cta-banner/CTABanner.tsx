"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui";
import { ScrollReveal, Magnetic } from "../shared/AnimationPrimitives";
import { MoveRight } from "lucide-react";

/**
 * CTABanner — Premium dark-themed floating Bento card
 */
export function CTABanner() {
  return (
    <section className="bg-white py-16 md:py-24 lg:py-32 relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        
        <ScrollReveal>
          <div className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden bg-secondary-900 px-6 py-16 sm:px-16 sm:py-24 text-center shadow-2xl shadow-secondary-900/20 border border-secondary-800">
            
            {/* Dark mode glow accents */}
            <div className="absolute top-[-30%] left-[-10%] w-[60%] h-[60%] bg-primary-500/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-30%] right-[-10%] w-[50%] h-[50%] bg-[#F28C28]/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
                </span>
                <span className="text-[13px] font-bold text-white/90 tracking-wide uppercase">
                  Join 10,000+ Teams
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
                Ready to transform <br className="hidden sm:block" />
                your hiring?
              </h2>

              <p className="text-lg md:text-xl text-secondary-300 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
                Join thousands of hospitality businesses using Hospitalink to find,
                match, and hire top talent faster than ever.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10 w-full sm:w-auto">
                <Magnetic strength={0.2}>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-primary-500 hover:bg-primary-400 text-white font-bold h-14 px-8 rounded-full shadow-lg shadow-primary-500/20 text-base"
                    >
                      Start Hiring Free
                      <MoveRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Magnetic>

                <Magnetic strength={0.1}>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border-white/10 font-bold h-14 px-8 rounded-full text-base backdrop-blur-sm"
                    >
                      Find Your Next Role
                    </Button>
                  </motion.div>
                </Magnetic>
              </div>

              {/* Trust markers */}
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-secondary-400">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Free forever for job seekers
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Setup in 2 minutes
                </div>
              </div>

            </div>
          </div>
        </ScrollReveal>
        
      </div>
    </section>
  );
}
