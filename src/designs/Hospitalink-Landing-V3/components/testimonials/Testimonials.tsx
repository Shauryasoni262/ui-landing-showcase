"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { Star } from "lucide-react";

/**
 * Testimonials — Editorial Single-Quote Slider
 */
export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "VP of HR, Boutique Collection",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
      quote: "Spodia cut our cost-per-hire by 60% compared to generic job boards within the first week. The candidate quality is unmatched.",
    },
    {
      name: "Marcus Thorne",
      role: "Executive Chef",
      avatar: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=200",
      quote: "Finally, a platform that doesn't just send me generic resumes but filters for actual culinary proficiency.",
    },
    {
      name: "Elena Rodriguez",
      role: "Director of Operations, Fast-Casual Group",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
      quote: "The speed of the AI matching is incredible. We filled 4 critical roles in just 48 hours during our launch.",
    },
    {
      name: "David Chen",
      role: "Founder, Luxury Villa Agency",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      quote: "Finding reliable estate managers used to be a nightmare. Spodia's verified pool changed that completely.",
    },
    {
      name: "Amanda Wei",
      role: "General Manager, Coastal Resorts",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
      quote: "A specialized tool that truly understands that hospitality hiring is about more than just a CV. The interface is beautiful and intuitive.",
    },
  ];

  return (
    <section id="testimonials" className="bg-white py-24 lg:py-32 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <ScrollReveal className="text-center mb-16 lg:mb-24">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-secondary-50 text-secondary-900 text-sm font-semibold mb-6 border border-secondary-200">
            Trusted by Industry Leaders
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-secondary-900 tracking-tight leading-[1.15] md:leading-[1.1]">
            Powering the next generation <br className="hidden md:block" /> of hospitality teams.
          </h2>
        </ScrollReveal>

        {/* Massive Interactive Quote */}
        <ScrollReveal delay={0.2} className="relative min-h-[300px] flex flex-col items-center justify-center text-center">
          
          {/* Static Star Rating (always visible) */}
          <div className="flex gap-1.5 mb-10 justify-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 md:w-6 md:h-6 fill-amber-400 text-amber-400" />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="max-w-4xl mx-auto"
            >
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] text-secondary-900 font-medium leading-[1.4] md:leading-[1.3] tracking-tight mb-12">
                "{testimonials[activeIndex].quote}"
              </p>
              
              <div>
                <h4 className="text-lg md:text-xl font-bold text-secondary-900 leading-tight mb-1.5">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-sm md:text-base text-secondary-500 font-medium">
                  {testimonials[activeIndex].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </ScrollReveal>

        {/* Interactive Avatars */}
        <ScrollReveal delay={0.4} className="mt-16 pt-10 border-t border-secondary-100 flex justify-center items-center gap-4 sm:gap-6">
          {testimonials.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative rounded-full transition-all duration-300 ${
                activeIndex === index 
                  ? "ring-2 ring-primary-500 ring-offset-4 scale-110" 
                  : "hover:scale-105 opacity-50 hover:opacity-100 grayscale hover:grayscale-0"
              }`}
            >
              <img 
                src={item.avatar} 
                alt={item.name} 
                className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover shadow-sm"
              />
            </button>
          ))}
        </ScrollReveal>

      </div>
    </section>
  );
}
