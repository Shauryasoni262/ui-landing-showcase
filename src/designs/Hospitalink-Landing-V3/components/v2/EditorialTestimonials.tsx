"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "We used to spend weeks filtering through unqualified resumes. With Spodia, we are instantly connected with pre-vetted professionals who actually fit our brand standard.",
    name: "Sarah Jenkins",
    role: "General Manager",
    property: "The Grand Plaza",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
    metric: "2 days",
    metricLabel: "to fill Head Chef role",
  },
  {
    quote: "The quality of candidates is unmatched. We hired an entire front-of-house team for our new property in under a week. Spodia is now our only hiring channel.",
    name: "Rajesh Mehta",
    role: "Director of Operations",
    property: "Oberoi Collection",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    metric: "15 hires",
    metricLabel: "in one week",
  },
  {
    quote: "As a boutique hotel, finding staff who understand our ethos was impossible before Spodia. Their matching engine understood exactly what we needed.",
    name: "Elena Torres",
    role: "Owner & Founder",
    property: "Casa Serena Boutique",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300",
    metric: "98%",
    metricLabel: "match accuracy",
  },
];

export function EditorialTestimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="py-12 md:py-20 lg:py-24 bg-[#f8fbff] relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">

        <ScrollReveal className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-900 mb-4 tracking-tight">
            Loved by industry leaders.
          </h2>
          <p className="text-base sm:text-lg text-secondary-500 max-w-xl mx-auto font-medium">
            The best properties in the world trust Spodia to build their teams.
          </p>
        </ScrollReveal>

        {/* Main Testimonial Card Container */}
        <div className="relative">
          <div className="bg-blue-50/50 rounded-[2rem] md:rounded-[2.5rem] border border-blue-100 overflow-hidden relative min-h-[400px]">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="w-full"
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 h-full">

                  {/* Left: Portrait + Metric (2 cols) - Hidden on Mobile */}
                  <div className="hidden lg:block lg:col-span-2 relative aspect-square sm:aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[500px] overflow-hidden bg-secondary-100">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover object-center"
                      priority
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 via-secondary-900/10 to-transparent" />

                    {/* Desktop Floating Metric Badge */}
                    <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-6 py-4 rounded-2xl shadow-xl border border-secondary-100 z-10">
                      <div className="text-3xl font-black text-[#2EA3D3]">{t.metric}</div>
                      <div className="text-xs font-bold text-secondary-500 uppercase tracking-widest">{t.metricLabel}</div>
                    </div>
                  </div>

                  {/* Right: Quote Content (3 cols) */}
                  <div className="lg:col-span-3 p-6 md:p-10 lg:p-16 flex flex-col justify-between">
                    
                    <div>
                      {/* Mobile Metric Badge */}
                      <div className="lg:hidden mb-6 bg-blue-50/80 inline-block px-4 py-2.5 rounded-xl border border-[#2EA3D3]/20 shadow-sm">
                        <div className="text-xl md:text-2xl font-black text-[#2EA3D3]">{t.metric}</div>
                        <div className="text-[10px] md:text-xs font-bold text-secondary-500 uppercase tracking-widest">{t.metricLabel}</div>
                      </div>

                      {/* Stars */}
                      <div className="flex gap-1 mb-6 md:mb-8">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="w-3.5 h-3.5 md:w-4 md:h-4 fill-[#2EA3D3] text-[#2EA3D3]" />
                        ))}
                      </div>

                      <Quote className="w-8 h-8 md:w-10 md:h-10 text-[#2EA3D3]/20 mb-4 md:mb-6 opacity-50" />

                      <p className="text-lg sm:text-2xl lg:text-3xl text-secondary-900 font-medium leading-relaxed mb-8 md:mb-10">
                        "{t.quote}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-6 md:pt-8 border-t border-secondary-100">
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-white shadow-lg shrink-0">
                          <Image
                            src={t.image}
                            alt={t.name}
                            width={56}
                            height={56}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-secondary-900 text-base md:text-lg truncate">{t.name}</div>
                          <div className="text-[10px] md:text-sm font-bold text-secondary-500 truncate">{t.role}, {t.property}</div>
                        </div>
                      </div>

                      {/* Desktop Navigation */}
                      <div className="hidden sm:flex gap-2 md:gap-3">
                        <button
                          onClick={prev}
                          className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-secondary-200 flex items-center justify-center text-secondary-500 hover:bg-[#2EA3D3] hover:text-white transition-all duration-300"
                        >
                          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                        <button
                          onClick={next}
                          className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-secondary-200 flex items-center justify-center text-secondary-500 hover:bg-[#2EA3D3] hover:text-white transition-all duration-300"
                        >
                          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile Navigation (Outside/Bottom) */}
          <div className="flex sm:hidden items-center justify-between mt-6">
            <div className="flex gap-1.5">
              {testimonials.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === current ? "w-6 bg-[#2EA3D3]" : "w-1.5 bg-secondary-200"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={prev} className="w-9 h-9 rounded-full border border-secondary-200 flex items-center justify-center"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={next} className="w-9 h-9 rounded-full border border-secondary-200 flex items-center justify-center"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Desktop Pagination Dots */}
          <div className="hidden sm:flex justify-center mt-8 md:mt-10 gap-3">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === current ? "w-10 md:w-12 bg-[#2EA3D3]" : "w-2.5 md:w-3 bg-secondary-200 hover:bg-secondary-400"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
