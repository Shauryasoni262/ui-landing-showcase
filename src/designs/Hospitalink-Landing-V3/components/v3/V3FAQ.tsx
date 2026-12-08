"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { BlurReveal, Magnetic } from "../shared/AnimationPrimitives";

const FAQS = [
  {
    question: "How does the Smart Match Engine work?",
    answer: "Our engine uses multi-dimensional scoring to evaluate candidates across 500+ hospitality skills, property-type experience, and location preferences to ensure a 98% cultural and technical fit."
  },
  {
    question: "Can I manage multiple properties from one account?",
    answer: "Yes, our Admin Module is designed for management groups. You can toggle between different hotel brands or restaurant locations while maintaining centralized oversight of all applications."
  },
  {
    question: "Is there a trial period for the Enterprise plan?",
    answer: "We offer a 14-day concierge-guided pilot for enterprise teams. This includes full access to the AI matching suite and a dedicated talent success manager."
  },
  {
    question: "How do you verify candidate skills?",
    answer: "Candidates go through a tiered verification process including skill proficiency mapping, media portfolio reviews, and KYC verification before being marked as 'Elite' in our system."
  }
];

export function V3FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 bg-[#FAF9F6] relative overflow-hidden">
      <div className="mx-auto max-w-4xl px-5">
        
        <div className="text-center mb-20">
          <BlurReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-xs font-bold uppercase tracking-widest mb-6">
              <HelpCircle className="w-4 h-4" />
              Common Questions
            </div>
          </BlurReveal>
          
          <BlurReveal delay={0.1}>
            <h2 className="text-4xl lg:text-6xl font-serif text-[#383227] leading-tight">
              Everything you <br />
              <span className="italic text-secondary-400">need to know.</span>
            </h2>
          </BlurReveal>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-[2rem] border transition-all duration-500 overflow-hidden ${
                  isOpen 
                    ? "bg-white border-primary-200 shadow-[0_20px_40px_-15px_rgba(31,161,217,0.1)]" 
                    : "bg-white/50 border-secondary-100 hover:border-secondary-200"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full px-8 py-7 flex items-center justify-between text-left group"
                >
                  <span className={`text-lg lg:text-xl font-bold transition-colors duration-300 ${
                    isOpen ? "text-primary-600" : "text-[#383227]"
                  }`}>
                    {faq.question}
                  </span>
                  
                  <Magnetic strength={0.2}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
                      isOpen ? "bg-primary-500 text-white rotate-180" : "bg-secondary-100 text-secondary-500 group-hover:bg-secondary-200"
                    }`}>
                      {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </div>
                  </Magnetic>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-8">
                        <div className="w-full h-px bg-secondary-100 mb-6" />
                        <p className="text-[#635D4D] text-lg leading-relaxed font-medium">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
