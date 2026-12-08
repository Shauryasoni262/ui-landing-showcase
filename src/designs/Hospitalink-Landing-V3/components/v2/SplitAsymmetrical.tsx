"use client";

import { motion } from "framer-motion";
import { ScrollReveal, ScrollStagger, StaggerItem } from "../shared/AnimationPrimitives";
import Image from "next/image";
import { Target, Zap, Users, Sparkles, ShieldCheck, MapPin } from "lucide-react";

const steps = [
  {
    title: "Intelligent Matching",
    desc: "AI-driven matching based on property culture and years of experience.",
    tags: ["98% Accuracy", "Cultural Fit"],
    icon: <Target className="w-5 h-5" />,
    color: "bg-[#F28C28]/10 text-[#F28C28]",
  },
  {
    title: "Instant Pipeline",
    desc: "Seamless transition from application to first interview in 48 hours.",
    tags: ["High Volume", "Luxury Ready"],
    icon: <Zap className="w-5 h-5" />,
    color: "bg-blue-50 text-[#2EA3D3]",
  },
  {
    title: "Talent Roster",
    desc: "Engage pre-vetted professionals even before your next role opens up.",
    tags: ["Passive Talent", "Always On"],
    icon: <Users className="w-5 h-5" />,
    color: "bg-secondary-100 text-secondary-600",
  }
];

export function SplitAsymmetrical() {
  return (
    <section className="py-12 md:py-20 lg:py-28 bg-[#FAF9F6] relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary-50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        
        <div className="flex flex-col lg:flex-row gap-12 sm:gap-16 lg:gap-24 items-center">
          
          {/* Left: Creative Vertical Image Stack */}
          <div className="w-full lg:w-[45%]">
            <ScrollReveal direction="right" className="relative">
              
              <div className="relative h-[380px] xs:h-[480px] sm:h-[580px] md:h-[650px] w-full max-w-[540px] mx-auto lg:mx-0">
                
                <div className="absolute top-8 md:top-10 right-0 left-8 md:left-10 bottom-8 md:bottom-10 border-2 border-secondary-100 rounded-[2.5rem] md:rounded-[3rem] -z-10" />
                
                <div className="absolute top-0 left-0 w-[90%] h-[85%] rounded-[3rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl border-2 md:border-4 border-white">
                  <Image
                    src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1200"
                    alt="Chef plating"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 45vw"
                  />
                </div>

                <motion.div 
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-0 right-0 w-[85%] xs:w-[75%] h-[60%] xs:h-[55%] bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl p-5 md:p-8 border border-secondary-50"
                >
                  <div className="h-full flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex flex-col">
                        <div className="flex gap-2 items-center">
                          <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-500 animate-pulse" />
                          <span className="text-[9px] md:text-[10px] font-black text-secondary-400 uppercase tracking-widest">Active Scan</span>
                        </div>
                        <p className="text-[8px] font-bold text-secondary-300 mt-0.5 tracking-tight whitespace-nowrap">Matching candidates...</p>
                      </div>
                      <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-[#F28C28]" />
                    </div>
                    
                    <div className="space-y-3 md:space-y-4">
                      {[
                        { name: "Marcus Chen", role: "Executive Chef", match: "98%", img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=150" },
                        { name: "Sarah Miller", role: "General Manager", match: "94%", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150" },
                        { name: "Alex Wilson", role: "F&B Director", match: "91%", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 md:gap-4 group">
                          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-secondary-50 overflow-hidden shadow-sm shrink-0">
                             <Image src={item.img} alt={item.name} width={40} height={40} className="object-cover w-full h-full" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-0.5">
                              <h5 className="text-[10px] md:text-[11px] font-bold text-secondary-900 truncate">{item.name}</h5>
                              <span className="text-[10px] md:text-[11px] font-black text-[#F28C28]">{item.match}</span>
                            </div>
                            <span className="text-[7px] md:text-[8px] font-bold text-secondary-400 uppercase tracking-widest truncate block">{item.role}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 md:pt-4 border-t border-secondary-50 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 md:gap-2">
                        <ShieldCheck className="w-3 md:w-3.5 h-3 md:h-3.5 text-green-500" />
                        <p className="text-[9px] md:text-[10px] font-black text-secondary-900 uppercase tracking-tight">Verified Pool</p>
                      </div>
                      <div className="flex -space-x-1.5 md:-space-x-2">
                        {[1,2,3].map(i => (
                          <div key={i} className="w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-white bg-secondary-100 overflow-hidden" />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

              </div>
            </ScrollReveal>
          </div>

          {/* Right: Content & Stepper */}
          <div className="w-full lg:w-[55%] flex flex-col items-center text-center lg:items-start lg:text-left">
            <ScrollReveal>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 md:w-12 bg-[#F28C28]" />
                <span className="text-[10px] md:text-xs font-black text-[#F28C28] uppercase tracking-[0.2em] md:tracking-[0.3em]">Precision Hiring</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-900 mb-6 md:mb-8 leading-[1.1] md:leading-tight tracking-tight">
                Hiring, but at the <br className="hidden sm:block" />
                <span className="text-[#F28C28]">speed of service.</span>
              </h2>
            </ScrollReveal>

            <ScrollStagger staggerDelay={0.1} className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6 w-full">
              {steps.map((step, idx) => (
                <StaggerItem key={idx}>
                  <div className="group relative bg-white p-6 md:p-8 rounded-[2rem] border border-secondary-100 shadow-sm hover:shadow-xl transition-all duration-300 text-left">
                    <div className="flex gap-4 md:gap-6 items-center mb-4">
                      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${step.color}`}>
                        {step.icon}
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl font-bold text-secondary-900 leading-tight">{step.title}</h3>
                        <div className="flex gap-2 mt-1.5">
                          {step.tags.map(tag => (
                            <span key={tag} className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-secondary-400 border border-secondary-100 px-2 py-0.5 rounded-full bg-secondary-50/50">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-secondary-500 font-medium text-sm md:text-base leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </ScrollStagger>
          </div>

        </div>
      </div>
    </section>
  );
}
