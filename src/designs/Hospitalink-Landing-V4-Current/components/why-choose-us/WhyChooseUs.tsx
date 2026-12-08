"use client";

import { ScrollReveal } from "../shared/AnimationPrimitives";
import { CheckCircle2, Rocket, Target, Award } from "lucide-react";
import { Button } from "@/components/ui";
import { motion } from "framer-motion";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-24 overflow-hidden flex flex-col items-center ">
      <div className="max-w-[1100px] w-full px-5 flex flex-col items-start">
        
        {/* Eyebrow Pill */}
        <ScrollReveal>
          <span className="inline-block border border-slate-300 text-slate-700 bg-transparent text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            Why choose us
          </span>
        </ScrollReveal>

        {/* Title */}
        <ScrollReveal className="w-full">
          <h2 className="text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] font-medium text-slate-900 tracking-tight leading-[1.15] max-w-[800px] mb-16 select-text">
            Why do we deserve to be called the best?{" "}
            <motion.span
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.45, ease: easeOutExpo, delay: 0.02 }}
              className="bg-accent-500 text-white px-4 py-1.5 rounded-none inline-block mt-2 md:mt-0 shadow-sm align-middle"
            >
              {"It's not just talk.".split(" ").map((word, wordIndex, arr) => {
                const prevWordsLength = arr.slice(0, wordIndex).reduce((acc, w) => acc + w.length, 0);
                return (
                  <span key={wordIndex} className="inline-block whitespace-nowrap">
                    {word.split("").map((char, charIndex) => {
                      const charOffset = prevWordsLength + charIndex;
                      return (
                        <motion.span
                          key={charIndex}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.02 + charOffset * 0.01, duration: 0.06 }}
                          className="inline-block"
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                    {wordIndex < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
                  </span>
                );
              })}
            </motion.span>
          </h2>
        </ScrollReveal>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
          
          {/* Left Cards Column (Cards 1, 2, 3) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Row with Card 1 & Card 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Card 1: Trusted by Entrepreneurs */}
              <ScrollReveal delay={0.1}>
                <div className="bg-gradient-to-bl from-orange-50/80 to-slate-50 border border-slate-200/60 rounded-lg p-7 flex flex-col h-full hover:shadow-sm transition-all relative overflow-hidden">
                  <div className="w-9 h-9 rounded-full border border-[#F28C28] text-[#F28C28] flex items-center justify-center mb-5 bg-white">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2.5 select-text">Trusted by Entrepreneurs</h3>
                  <p className="text-slate-500 text-[11px] font-medium leading-relaxed select-text pr-2">
                    Thousands of businesses rely on Hospitalink to quickly find qualified and motivated candidates. Our advanced matching algorithms make building your team effortless.
                  </p>
                </div>
              </ScrollReveal>

              {/* Card 2: Fast & Easy Hiring */}
              <ScrollReveal delay={0.2}>
                <div className="bg-gradient-to-bl from-orange-50/80 to-slate-50 border border-slate-200/60 rounded-lg p-7 flex flex-col h-full hover:shadow-sm transition-all relative overflow-hidden">
                  <div className="w-9 h-9 rounded-full border border-[#F28C28] text-[#F28C28] flex items-center justify-center mb-5 bg-white">
                    <Rocket className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2.5 select-text">Fast & Easy Hiring</h3>
                  <p className="text-slate-500 text-[11px] font-medium leading-relaxed select-text pr-2">
                    Skip the complicated steps. Simply post your job, and our system instantly connects you with qualified applicants ready for review.
                  </p>
                </div>
              </ScrollReveal>

            </div>

            {/* Card 3: Quality Over Quantity */}
            <ScrollReveal delay={0.3}>
              <div className="bg-gradient-to-bl from-orange-50/80 to-slate-50 border border-slate-200/60 rounded-lg p-7 flex flex-col hover:shadow-sm transition-all">
                <div className="w-9 h-9 rounded-full border border-[#F28C28] text-[#F28C28] flex items-center justify-center mb-5 bg-white">
                  <Target className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2.5 select-text">Quality Over Quantity</h3>
                <p className="text-slate-500 text-[11px] font-medium leading-relaxed select-text pr-4 md:pr-12">
                  We emphasize relevance in our matching process. Expect fewer random applications and more highly-qualified matches that truly align with your specific requirements.
                </p>
              </div>
            </ScrollReveal>

          </div>

          {/* Right Card (Card 4: Scalable for Your Growth - Vibrant Orange) */}
          <div className="lg:col-span-4 lg:h-full flex w-full">
            <ScrollReveal delay={0.4} className="w-full lg:h-full flex">
              <div className="bg-gradient-to-br from-[#F28C28] to-[#E57A1A] rounded-lg p-8 text-white flex flex-col justify-between items-start lg:h-full min-h-[300px] lg:min-h-[380px] shadow-md w-full relative overflow-hidden border border-orange-400">
                
                <div>
                  <div className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center text-white mb-6">
                    <Award className="w-4 h-4" />
                  </div>
                  <h3 className="text-[1.35rem] font-bold mb-4 tracking-tight select-text leading-tight pr-4">Scalable for Your Growth</h3>
                  <p className="text-white/90 text-xs font-medium leading-relaxed select-text">
                    Whether hiring your first employee or expanding rapidly, Hospitalink scales with your business. From recruitment to onboarding, we provide the tools you need for a seamless journey.
                  </p>
                </div>

                <Button
                  className="mt-8 bg-white hover:bg-slate-50 text-[#F28C28] font-bold text-sm rounded-none shadow-sm px-6 h-12 transition-all cursor-pointer w-full"
                  onClick={() => window.location.href = "/employer/register"}
                >
                  Get started
                </Button>

              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
