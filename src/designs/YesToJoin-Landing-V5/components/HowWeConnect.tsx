"use client";

import React from "react";

const CONNECT_STEPS = [
  {
    num: "01",
    title: "Share the Opportunity",
    desc: "Employers start with the streamlined job-posting flow and provide the details candidates need.",
  },
  {
    num: "02",
    title: "Help the Right People Find It",
    desc: "Job seekers explore openings through specific titles, luxury destinations and hospitality career areas.",
  },
  {
    num: "03",
    title: "Review Applications",
    desc: "Employers use the intuitive applicant workflow to filter, evaluate and shortlist interested candidates.",
  },
  {
    num: "04",
    title: "Make the Next Connection",
    desc: "Both sides use the current YesToJoin journey to conduct interviews and complete hiring effortlessly.",
  },
];

export function HowWeConnect() {
  return (
    <section id="how-we-connect" className="py-10 sm:py-13 bg-[#0d121c] text-white border-t border-slate-800">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-6 sm:mb-8 text-left">
          <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#ffad78] block mb-1.5">
            How It Works
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
            How do we connect hospitality brands with{" "}
            <em className="text-[#ffad78] not-italic">top-tier talent</em> in a chill way?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Keep the hiring journey simple for hospitality teams and clearer for people looking for their next role.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {CONNECT_STEPS.map((step) => (
            <article
              key={step.num}
              className="p-4 sm:p-5 rounded-xl border border-slate-800 bg-white/[0.03] hover:bg-white/[0.06] hover:border-slate-700 transition-all text-left flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-accent-500/20 text-[#ffad78] flex items-center justify-center font-extrabold text-xs mb-3 font-mono">
                  {step.num}
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-white mb-1.5 leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

