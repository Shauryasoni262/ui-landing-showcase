"use client";

import { motion } from "framer-motion";
import { Zap, Search, Users, Briefcase, ArrowRight } from "lucide-react";
import { BlurReveal, GlowCard, ScrollStagger, StaggerItem, Magnetic } from "../shared/AnimationPrimitives";

const SERVICES = [
  {
    num: "01",
    title: "Instant Sourcing",
    desc: "Connect with verified hospitality professionals in minutes, not days.",
    icon: Zap,
    color: "bg-[#E8F3EE]",
    iconColor: "text-[#4CAF50]",
    blob: "rounded-[3rem_1rem_3rem_1rem]"
  },
  {
    num: "02",
    title: "AI Matchmaking",
    desc: "Our engine scores candidates against your specific property requirements.",
    icon: Search,
    color: "bg-[#FFF4E0]",
    iconColor: "text-[#FF9800]",
    blob: "rounded-[1rem_3rem_1rem_3rem]"
  },
  {
    num: "03",
    title: "Talent Pools",
    desc: "Build private pipelines of passive talent for future openings.",
    icon: Users,
    color: "bg-[#F5F1FF]",
    iconColor: "text-[#9C27B0]",
    blob: "rounded-[2rem_2rem_4rem_2rem]"
  },
  {
    num: "04",
    title: "Full ATS",
    desc: "Manage your entire hiring workflow from one intuitive dashboard.",
    icon: Briefcase,
    color: "bg-[#E3F2FD]",
    iconColor: "text-[#2196F3]",
    blob: "rounded-[3rem_3rem_1rem_3rem]"
  }
];

export function V3Services() {
  return (
    <section id="services" className="pt-12 lg:pt-20 pb-20 lg:pb-32 bg-[#FAF9F6] relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 md:mb-24">
          <BlurReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6">
              Our Core Services
            </div>
          </BlurReveal>
          <BlurReveal delay={0.1}>
            <h2 className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif text-[#383227] leading-[0.95] tracking-tight">
              How can we <br />
              <span className="italic text-[#1FA1D9]">help you?</span>
            </h2>
          </BlurReveal>
        </div>

        <ScrollStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((service, i) => (
            <StaggerItem key={i}>
              <GlowCard className={`h-full bg-white ${service.blob} p-6 md:p-8 border border-secondary-100 hover:border-secondary-200 transition-all duration-500 hover:shadow-2xl group relative z-10 flex flex-col items-center md:items-start text-center md:text-left`}>
                <div className="relative mb-6 md:mb-8 flex justify-center md:justify-start w-full">
                  <div className={`w-12 h-12 md:w-14 md:h-14 ${service.color} ${service.iconColor} rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                    <service.icon className="w-6 h-6 md:w-7 md:h-7" />
                  </div>
                  <span className="absolute -top-4 right-0 md:-right-2 text-4xl md:text-5xl font-serif text-secondary-100/50 group-hover:text-primary-100 transition-colors">
                    {service.num}
                  </span>
                </div>

                <h3 className="text-lg md:text-xl font-bold text-secondary-900 mb-2 md:mb-3 leading-tight">
                  {service.title}
                </h3>
                <p className="text-[#635D4D] text-sm md:text-base leading-relaxed font-medium mb-4">
                  {service.desc}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between group/btn cursor-pointer">
                  <div className="flex gap-1">
                    <div className={`w-1 h-1 rounded-full ${service.iconColor} opacity-20`} />
                    <div className={`w-1 h-1 rounded-full ${service.iconColor} opacity-40`} />
                    <div className={`w-1 h-1 rounded-full ${service.iconColor}`} />
                  </div>
                  <motion.div 
                    whileHover={{ x: 3 }}
                    className={`w-8 h-8 rounded-full border border-secondary-100 flex items-center justify-center group-hover:bg-secondary-900 group-hover:text-white transition-all`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
