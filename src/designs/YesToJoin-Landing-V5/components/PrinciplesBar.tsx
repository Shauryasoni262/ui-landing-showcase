"use client";

import React from "react";
import { Search, Home, Repeat, Globe } from "lucide-react";

const PRINCIPLES = [
  {
    icon: Search,
    title: "Hospitality-First",
    subtitle: "Many Careers, One Focus",
  },
  {
    icon: Home,
    title: "India-Led Launch",
    subtitle: "Local Relevance First",
  },
  {
    icon: Repeat,
    title: "Regional Connection",
    subtitle: "South Asia, Then Southeast Asia",
  },
  {
    icon: Globe,
    title: "Global Outlook",
    subtitle: "Grow Market by Market",
  },
];

export function PrinciplesBar() {
  return (
    <section className="bg-gradient-to-r from-[#fff3e8] via-[#fffaf5] to-[#fff3e8] border-y border-[#f2c3a3] py-4 sm:py-5">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {PRINCIPLES.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="min-h-[58px] p-2.5 sm:p-3 rounded-lg border border-[#eed4c1] bg-white/95 shadow-2xs flex items-center gap-2.5 text-left"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-accent-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-orange-500/20">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <strong className="text-xs sm:text-[13px] font-bold text-[#202736] block leading-tight truncate">
                    {p.title}
                  </strong>
                  <small className="text-[10px] text-[#576272] font-semibold block leading-tight mt-0.5 truncate">
                    {p.subtitle}
                  </small>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

