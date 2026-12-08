"use client";

import { useState } from "react";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: "This is awesome! My team is super chill, and I'm really glad I went with Hospitalink. Their work is quick and top notch!",
    name: "Ahmad Fahrozi",
    role: "Head Manager of Skyliner",
    company: "Skyliner",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
  },
  {
    quote: "Finding high-quality kitchen and restaurant staff used to take weeks. With Hospitalink, we connect with verified candidates in a few clicks.",
    name: "Marcus Thorne",
    role: "Executive Chef",
    company: "The Grand Bistro",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: "spring" as const, stiffness: 350, damping: 32 },
      opacity: { duration: 0.25 }
    }
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 120 : -120,
    opacity: 0,
    transition: {
      x: { type: "spring" as const, stiffness: 350, damping: 32 },
      opacity: { duration: 0.25 }
    }
  })
};

export function Testimonials() {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const currentIndex = Math.abs(page % TESTIMONIALS.length);
  const current = TESTIMONIALS[currentIndex];

  const prev = () => paginate(-1);
  const next = () => paginate(1);

  return (
    <section className="bg-[#EEF2FF] py-24 overflow-hidden flex flex-col items-center w-full relative z-0">
      <div className="max-w-[1100px] w-full px-5 flex flex-col items-start relative z-10">
        
        {/* Eyebrow Pill */}
        <ScrollReveal>
          <span className="inline-block border border-slate-300 text-slate-700 bg-transparent text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            Testimonial
          </span>
        </ScrollReveal>

        {/* Title & Slider controls row */}
        <ScrollReveal className="w-full flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <h2 className="text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] font-medium text-slate-900 tracking-tight leading-[1.15] max-w-[950px] select-text">
            What do people{" "}
            <motion.span
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.45, ease: easeOutExpo, delay: 0.02 }}
              className="bg-blue-600 text-white px-4 py-1.5 rounded-none inline-block shadow-sm align-middle"
            >
              {"say about us?".split(" ").map((word, wordIndex, arr) => {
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
            </motion.span>{" "}
            <br />
            Let&apos;s listen.
          </h2>

          {/* Controls */}
          <div className="flex items-center gap-4 self-start md:self-end pb-3">
            <button
              onClick={prev}
              className="h-12 w-12 border border-slate-300 text-slate-500 bg-transparent hover:bg-slate-200 hover:text-slate-900 rounded-full flex items-center justify-center transition-all cursor-pointer"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="h-12 w-12 border-2 border-slate-900 text-slate-900 bg-transparent hover:bg-slate-200 rounded-full flex items-center justify-center transition-all cursor-pointer"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </ScrollReveal>

        {/* Slider Card */}
        <ScrollReveal className="w-full relative mt-4 min-h-[420px]">
          
          {/* Stacked Shadow Effects (Bottom Layers) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[95%] h-full bg-blue-400 rounded-3xl -z-10 translate-y-4" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[88%] h-full bg-blue-300 rounded-3xl -z-20 translate-y-8" />

          {/* Main Sliding Content Container */}
          <div className="overflow-hidden rounded-3xl w-full min-h-[420px] relative z-10">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="bg-blue-600 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12 min-h-[420px] w-full"
              >
                
                {/* Left Column (Quote Info) */}
                <div className="md:col-span-7 p-8 md:p-14 flex flex-col justify-between text-white relative overflow-hidden">
                  
                  {/* Giant Watermark Quote */}
                  <div className="absolute top-0 right-8 text-[280px] leading-none text-white/10 font-serif select-none pointer-events-none">
                    &ldquo;
                  </div>

                  <div className="relative z-10">
                    {/* Brand / Logo */}
                    <div className="flex items-center gap-2 mb-12">
                      <div className="h-8 w-8 bg-[#F28C28] rounded flex items-center justify-center font-bold text-sm shadow-sm text-white">
                        H
                      </div>
                      <span className="font-bold text-lg">{current.company}</span>
                    </div>

                    {/* Quote Text */}
                    <p className="text-xl md:text-[1.75rem] font-medium leading-normal mb-12 select-text pr-4 max-w-[90%]">
                      &ldquo;{current.quote}&rdquo;
                    </p>
                  </div>

                  {/* Author Footer */}
                  <div className="relative z-10">
                    <h4 className="text-lg font-bold select-text mb-1">{current.name}</h4>
                    <p className="text-sm text-blue-200 font-medium select-text">
                      Dubai - {current.role}
                    </p>
                  </div>

                </div>

                {/* Right Column (Image) */}
                <div className="md:col-span-5 bg-blue-700 relative min-h-[300px] md:min-h-full overflow-hidden">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
