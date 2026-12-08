"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Show what you bring",
    desc: "Present your skills, certifications, hospitality experience and work preferences.",
  },
  {
    num: "02",
    title: "Explore roles that fit",
    desc: "Search by title, career area, property type, location and employment type.",
  },
  {
    num: "03",
    title: "Make your next move",
    desc: "Review job details, apply with one click and connect directly with hiring managers.",
  },
];

export function CareerJourneySteps() {
  return (
    <section className="py-10 sm:py-13 bg-[#151923] text-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 text-left space-y-3">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#ffad78] block">
              A Clearer Career Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
              Good opportunities start with a good connection.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Make your skills easier for the right hospitality employers to discover. Build a profile,
              explore relevant roles and prepare for your next career move.
            </p>
            <div className="pt-1">
              <Link
                href="/employee/register"
                className="inline-flex items-center justify-center gap-2 px-4.5 py-2.5 rounded-lg bg-accent-500 hover:bg-accent-600 active:bg-accent-700 text-white text-xs sm:text-sm font-extrabold shadow-md shadow-accent-500/20 transition-all"
              >
                <span>Create your profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Steps Cards */}
          <div className="lg:col-span-7 grid gap-2.5">
            {STEPS.map((s) => (
              <article
                key={s.num}
                className="p-3.5 sm:p-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] hover:border-white/20 transition-all flex items-start gap-3 text-left"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#f36c21]/20 text-[#ffad78] flex items-center justify-center font-extrabold text-xs sm:text-sm shrink-0 font-mono">
                  {s.num}
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white mb-0.5 leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {s.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

