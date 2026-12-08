"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BlurReveal, Magnetic, ScrollReveal } from "../shared/AnimationPrimitives";

const TEAM_ITEMS = [
  {
    name: "Media Portfolio",
    desc: "Showcase your culinary or service expertise through photos and videos.",
    img: "/images/v3/person_1.png",
    color: "bg-[#E3F2FD]",
    underline: "border-[#2196F3]"
  },
  {
    name: "Skill Proficiency",
    desc: "1-5 scale mapping for 500+ hospitality specific skills.",
    img: "/images/v3/person_2.png",
    color: "bg-[#FFF4E0]",
    underline: "border-[#FF9800]"
  },
  {
    name: "Privacy Control",
    desc: "Complete control over who sees your resume, phone, and salary.",
    img: "/images/v3/person_3.png",
    color: "bg-[#F5F1FF]",
    underline: "border-[#9C27B0]"
  },
  {
    name: "Express Interest",
    desc: "Connect directly with your favorite hotel brands before they post a job.",
    img: "/images/v3/person_4.png",
    color: "bg-[#E8F3EE]",
    underline: "border-[#4CAF50]"
  }
];

export function V3TeamSection() {
  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-5">
        
        {/* Header Area */}
        <div className="flex flex-col items-center text-center mb-20 relative">
          <BlurReveal>
            <div className="inline-block px-5 py-2 rounded-full border border-secondary-200 text-[12px] font-bold tracking-[0.1em] text-secondary-500 mb-8 uppercase">
              For Professionals
            </div>
          </BlurReveal>

          <BlurReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif text-[#383227] leading-tight relative">
              Your professional <br className="md:hidden" />
              <span className="relative inline-block px-4">
                identity
                <motion.svg
                  viewBox="0 0 200 100"
                  className="absolute inset-0 -translate-y-2 w-[110%] h-[120%] -left-[5%] text-[#F28C28] fill-none stroke-current stroke-[2]"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                >
                  <ellipse cx="100" cy="50" rx="90" ry="40" strokeLinecap="round" transform="rotate(-2 100 50)" />
                </motion.svg>
              </span>
              <motion.span 
                animate={{ rotate: [0, 20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="inline-block ml-4 text-4xl lg:text-5xl text-[#383227] align-middle"
              >
                ✦
              </motion.span>
            </h2>
          </BlurReveal>
          
          <motion.div 
            animate={{ x: [0, 10, 0], y: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[15%] top-0 text-3xl text-secondary-200 opacity-50 rotate-12"
          >
            ✍️
          </motion.div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {TEAM_ITEMS.map((item, i) => (
            <ScrollReveal
              key={item.name}
              delay={i * 0.1}
              scale={true}
              className="group flex flex-col items-center text-center"
            >
              {/* Image Circle / Blob */}
              <div className="relative mb-8">
                <Magnetic strength={0.2}>
                  <div className={`w-40 h-40 lg:w-48 lg:h-48 rounded-[3rem] ${item.color} overflow-hidden relative transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2 shadow-xl`}>
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                </Magnetic>
                {/* Small floating element like the heart in the image */}
                {i === 1 && (
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-1/2 -left-4 w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-xl border border-secondary-50 border-b-2 z-20"
                  >
                    ❤️
                  </motion.div>
                )}
              </div>

              {/* Text Area */}
              <h3 className="text-2xl font-serif text-[#383227] mb-3 relative">
                {item.name}
                <div className={`absolute -bottom-1 left-0 w-1/2 h-[3px] border-b-2 ${item.underline} opacity-60 group-hover:w-full transition-all duration-300`} />
              </h3>
              <p className="text-secondary-600 font-medium leading-relaxed max-w-[200px]">
                {item.desc}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
