"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { UserPlus, Cpu, MessageSquare, Briefcase, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: <UserPlus className="w-8 h-8" />,
    title: "Create Profile",
    desc: "Tell us about your property and culture.",
    highlight: "takes 2 mins",
    color: "text-[#2EA3D3]",
    bgColor: "bg-blue-50"
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "AI Matching",
    desc: "Verified pros fit your exact criteria.",
    highlight: "98% accuracy",
    color: "text-[#F28C28]",
    bgColor: "bg-orange-50"
  },
  {
    icon: <MessageSquare className="w-8 h-8" />,
    title: "Connect",
    desc: "Schedule interviews with calendar sync.",
    highlight: "instant sync",
    color: "text-green-600",
    bgColor: "bg-green-50"
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "Hire",
    desc: "Onboard your new team member.",
    highlight: "seamless flow",
    color: "text-secondary-900",
    bgColor: "bg-secondary-100"
  }
];

export function HowItWorks() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-[#fafafa] relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        <ScrollReveal className="mb-16">
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end gap-6 text-center lg:text-left">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-900 mb-6 tracking-tight">
                How Spodia <span className="text-[#2EA3D3]">works.</span>
              </h2>
              <p className="text-base md:text-lg lg:text-xl text-secondary-500 font-medium leading-relaxed">
                A frictionless journey from job post to first shift.
              </p>
            </div>
            <div className="hidden lg:block pb-2">
              <div className="flex items-center gap-2 text-[#F28C28] font-bold text-sm tracking-widest uppercase">
                Step by step <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, idx) => (
            <ScrollReveal 
              key={idx} 
              direction="up" 
              delay={idx * 0.1}
              className="group"
            >
              <div className="relative h-full bg-white p-8 lg:p-10 rounded-[2.5rem] border border-secondary-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                {/* Step Number Badge */}
                <div className="absolute top-6 right-8 text-5xl font-black text-secondary-50 opacity-50 group-hover:text-[#2EA3D3]/10 transition-colors">
                  {idx + 1}
                </div>

                <div className={`w-16 h-16 ${step.bgColor} ${step.color} rounded-2xl flex items-center justify-center mb-8 shadow-inner`}>
                  {step.icon}
                </div>

                <h3 className="text-2xl font-bold text-secondary-900 mb-4 tracking-tight">
                  {step.title}
                </h3>
                
                <p className="text-secondary-500 font-medium leading-relaxed mb-6">
                  {step.desc}
                </p>

                <div className="pt-6 border-t border-secondary-50 flex items-center justify-between">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${step.color}`}>
                    {step.highlight}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary-200 group-hover:bg-[#F28C28] transition-colors" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
