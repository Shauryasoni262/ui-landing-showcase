"use client";

import { motion } from "framer-motion";
import { ScrollReveal, ScrollStagger, StaggerItem } from "../shared/AnimationPrimitives";
import { CheckCircle2 } from "lucide-react";

/**
 * Dual Benefits Section — Split-Screen "Sticky" Scroll layout
 */
export function DualBenefitsSection() {
  const employeeFeatures = [
    { title: "Create Professional Profile", desc: "Build a comprehensive hospitality portfolio instantly." },
    { title: "Upload & Track Resume", desc: "Secure version tracking with employer alerts." },
    { title: "Smart Matching", desc: "Our AI engine scores your fit for each hospitality role." },
    { title: "Real-Time Tracking", desc: "Get notified instantly from application to hire." },
  ];

  const employerFeatures = [
    { title: "Post Jobs in Minutes", desc: "Smart templates equipped with automated requirements." },
    { title: "Search 500K+ Candidates", desc: "Advanced filters across the hospitality sector." },
    { title: "Manage Pipeline", desc: "Bulk actions, shortlists, and internal team notes." },
    { title: "Direct Contact", desc: "Unlock resumes and connect with talent instantly." },
  ];

  return (
    <section id="benefits" className="relative bg-white py-12 md:py-24 lg:py-32 border-t border-secondary-200/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12 md:mb-16 lg:mb-24">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-secondary-900 mb-4 md:mb-6 tracking-tight leading-[1.15] md:leading-[1.1]">
            One platform. <br className="hidden md:block" />
            <span className="text-[#1FA1D9]">Dual value.</span>
          </h2>
          <p className="text-base sm:text-lg text-secondary-600 max-w-2xl mx-auto">
            Spodia connects top hospitality talent with the world&apos;s best properties.
          </p>
        </ScrollReveal>

        <div className="flex flex-col gap-16 md:gap-24 lg:gap-32">
          
          {/* Employee Section */}
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-20 relative">
            <div className="w-full lg:w-1/2 lg:sticky lg:top-32 h-fit">
              <ScrollReveal direction="left">
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-50 text-[#F28C28] text-sm font-semibold mb-6 border border-orange-100">
                  For Job Seekers
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary-900 mb-4 md:mb-6">
                  Your hospitality career, elevated.
                </h3>
                <p className="text-base sm:text-lg text-secondary-600 mb-8">
                  The tools you need to land your dream role in the hospitality industry.
                </p>
                <div className="relative group">
                  <div className="absolute inset-0 bg-[#F28C28]/20 rounded-[2rem] sm:rounded-[3rem] blur-2xl sm:blur-3xl group-hover:bg-[#F28C28]/30 transition-colors" />
                  <div className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden border-4 sm:border-8 border-white shadow-2xl aspect-video sm:aspect-[4/3] bg-white">
                    <img 
                      src="https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=1200" 
                      alt="Luxury Hotel Concierge"
                      className="w-full h-full object-cover transition-all duration-700"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
            
            <div className="w-full lg:w-1/2 pt-2 sm:pt-6 lg:pt-32">
              <ScrollStagger staggerDelay={0.15} className="flex flex-col gap-4 sm:gap-6 md:gap-8">
                {employeeFeatures.map((item, i) => (
                  <StaggerItem key={i}>
                    <div className="flex gap-4 p-6 rounded-2xl bg-white border border-secondary-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center shrink-0 border border-orange-100 text-[#F28C28]">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-secondary-900 mb-2">{item.title}</h4>
                        <p className="text-secondary-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
                <StaggerItem>
                  <button className="mt-4 px-8 py-4 bg-[#F28C28] hover:bg-[#d97d24] text-white font-bold rounded-xl shadow-lg shadow-[#F28C28]/20 transition-all w-fit">
                    Create your free profile
                  </button>
                </StaggerItem>
              </ScrollStagger>
            </div>
          </div>

          <div className="w-full h-px bg-secondary-200 my-4" />

          {/* Employer Section */}
          <div className="flex flex-col-reverse lg:flex-row gap-8 sm:gap-12 lg:gap-20 relative">
            <div className="w-full lg:w-1/2 pt-2 sm:pt-6 lg:pt-32">
              <ScrollStagger staggerDelay={0.15} className="flex flex-col gap-4 sm:gap-6 md:gap-8">
                {employerFeatures.map((item, i) => (
                  <StaggerItem key={i}>
                    <div className="flex gap-4 p-6 rounded-2xl bg-white border border-secondary-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center shrink-0 border border-primary-100 text-primary-500">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-secondary-900 mb-2">{item.title}</h4>
                        <p className="text-secondary-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
                <StaggerItem>
                  <button className="mt-4 px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 transition-all w-fit">
                    Start hiring today
                  </button>
                </StaggerItem>
              </ScrollStagger>
            </div>

            <div className="w-full lg:w-1/2 lg:sticky lg:top-32 h-fit">
              <ScrollReveal direction="right">
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-6 border border-primary-100">
                  For Employers
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary-900 mb-4 md:mb-6">
                  Build your dream team.
                </h3>
                <p className="text-base sm:text-lg text-secondary-600 mb-8">
                  Find verified professionals with industry-specific skills, fast.
                </p>
                <div className="relative group">
                  <div className="absolute inset-0 bg-primary-500/20 rounded-[2rem] sm:rounded-[3rem] blur-2xl sm:blur-3xl group-hover:bg-primary-500/30 transition-colors" />
                  <div className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden border-4 sm:border-8 border-white shadow-2xl aspect-video sm:aspect-[4/3] bg-white">
                    <img 
                      src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200" 
                      alt="Luxury Resort Management"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
