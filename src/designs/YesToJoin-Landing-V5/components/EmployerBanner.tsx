"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function EmployerBanner() {
  return (
    <section id="employers" className="py-8 sm:py-11 bg-[#f8f9fa]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden p-6 sm:p-9 rounded-2xl border border-slate-800 bg-slate-950 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 text-left">
          {/* Background High-Resolution Hospitality Promotional Banner */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/landing/employer-promotional-banner.png"
            alt="Premier promotional banner for hospitality employers and hotels"
            className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40 pointer-events-none" />

          <div className="relative z-10 max-w-xl space-y-2">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#ffad78] block">
              For Employers &amp; Recruiters · Free Job Posting
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight leading-tight">
              Find People Who Know What Great Service Means.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Start with a free job post and connect with hospitality-minded candidates across hotels, resorts,
              restaurants, travel, tourism and guest experience.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0 w-full sm:w-auto">
            <Link
              href="/register?role=employer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-lg bg-accent-500 hover:bg-accent-600 active:bg-accent-700 text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-accent-500/25 transition-all text-center"
            >
              <span>Post a Job for Free</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="/login?role=employer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all text-center backdrop-blur-xs"
            >
              <span>Employer Log In</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

