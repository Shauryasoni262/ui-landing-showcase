"use client";

import React from "react";
import { Hotel, Sparkles, Globe } from "lucide-react";

const REASONS = [
  {
    icon: Hotel,
    title: "Hospitality Comes First",
    desc: "Career areas are organised around the real work of hotels, resorts, restaurants, travel and guest services.",
  },
  {
    icon: Sparkles,
    title: "Easy to Get Started",
    desc: "Clear job-seeker and employer journeys help visitors find the next step without unnecessary complexity.",
  },
  {
    icon: Globe,
    title: "Made in India, for a Wider World",
    desc: "Starting with India, with a staged plan to connect hospitality opportunities across South Asia and Southeast Asia.",
  },
];

export function WhyYesToJoin() {
  return (
    <section id="why-yestojoin" className="py-10 sm:py-13 bg-[#f8f9fa] border-b border-slate-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-6 sm:mb-8 text-left">
          <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[var(--accent-500, #f36c21)] block mb-1.5">
            Why Choose Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#151923] tracking-tight leading-tight">
            Why do we deserve to be called the best?{" "}
            <em className="text-[var(--accent-500, #f36c21)] not-italic">It&apos;s not just talk.</em>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            We’re building a focused, accessible career portal around the needs of hospitality job seekers
            and employers.
          </p>
        </div>

        {/* 3 Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5">
          {REASONS.map((r, idx) => {
            const Icon = r.icon;
            return (
              <article
                key={idx}
                className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-gradient-to-br from-white to-[#fffaf6] shadow-2xs hover:shadow-md hover:border-[#efb38a] transition-all text-left flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-orange-50 text-[#bd5419] flex items-center justify-center font-bold mb-3 shadow-2xs">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#151923] mb-1.5 leading-snug">
                    {r.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    {r.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

