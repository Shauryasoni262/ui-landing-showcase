"use client";

import { TRUST_STATS, PARTNER_LOGOS } from "../../data/landingData";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { MoveRight, ShieldCheck, Users, Briefcase } from "lucide-react";

const statIcons = [
  <Users key="users" className="w-5 h-5" />,
  <ShieldCheck key="shield" className="w-5 h-5" />,
  <Briefcase key="briefcase" className="w-5 h-5" />
];

/**
 * TrustBar — Professional Social Proof & Metrics
 */
export function TrustBar() {
  return (
    <section
      id="trust-bar"
      className="relative overflow-hidden bg-[#fafafa] py-16 lg:py-20 border-y border-secondary-100"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
          {/* Headline & CTA */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-[10px] font-bold uppercase tracking-widest mb-4 border border-primary-100">
                Industry Standard
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6 tracking-tight leading-tight">
                Trusted by the world&apos;s <br className="hidden md:block" />
                <span className="text-[#1FA1D9]">leading</span> properties.
              </h2>
              <a href="#employers" className="group inline-flex items-center gap-2 text-sm font-bold text-[#F28C28] hover:text-[#d97d24] transition-colors">
                Join 10,000+ employers
                <MoveRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </ScrollReveal>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
              {TRUST_STATS.map((stat, idx) => (
                <ScrollReveal key={stat.label} delay={idx * 0.1}>
                  <div className="bg-white p-6 rounded-2xl border border-secondary-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${idx % 2 === 0 ? 'bg-primary-50 text-primary-500' : 'bg-orange-50 text-[#F28C28]'}`}>
                        {statIcons[idx]}
                      </div>
                      <span className="text-[10px] font-black text-secondary-400 uppercase tracking-widest">{stat.label}</span>
                    </div>
                    <div className="text-2xl md:text-3xl font-black text-secondary-900 leading-none">
                      {stat.value}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Marquee Section */}
        <div className="relative w-full">
          {/* Subtle fade masks */}
          <div className="absolute top-0 bottom-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#fafafa] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#fafafa] to-transparent z-10 pointer-events-none" />

          <div className="flex w-fit animate-[landingMarquee_50s_linear_infinite] hover:!animate-none py-4">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, i) => (
              <div
                key={`${logo}-${i}`}
                className="mx-4 md:mx-8 flex h-16 md:h-20 px-8 shrink-0 items-center justify-center rounded-2xl bg-white border border-secondary-100 shadow-sm transition-all duration-300 hover:border-primary-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer grayscale opacity-40 hover:grayscale-0 hover:opacity-100 group"
              >
                <span className="text-sm md:text-base font-bold text-secondary-500 group-hover:text-primary-600 transition-colors whitespace-nowrap uppercase tracking-widest italic">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
