"use client";

import React from "react";
import Link from "next/link";
import { Search, MapPin, UserPlus, ArrowRight } from "lucide-react";

export function JobsDirectory() {
  return (
    <section id="jobs" className="py-10 sm:py-13 bg-white border-b border-slate-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8 text-left">
          <div className="max-w-2xl">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[var(--accent-500, #f36c21)] block mb-1.5">
              Your Next Hospitality Opportunity
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151923] tracking-tight leading-tight">
              Explore Jobs. Make Your Next Move.
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              Browse verified openings across hotels, resorts, restaurants, and tourism brands with zero candidate placement fees.
            </p>
          </div>
          <Link
            href="/jobs"
            className="text-xs font-bold text-[var(--accent-500, #f36c21)] hover:text-[#da5710] inline-flex items-center gap-1 shrink-0 self-start sm:self-auto"
          >
            <span>Search Jobs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3 Directory Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5">
          {/* Card 1: Search by Role */}
          <Link
            href="/jobs"
            className="group p-4 sm:p-5 rounded-xl border border-slate-200 border-t-4 border-t-[var(--accent-500, #f36c21)] bg-gradient-to-b from-white to-[#fffaf6] shadow-2xs hover:shadow-lg hover:border-[#eea16f] transition-all duration-300 hover:-translate-y-0.5 text-left flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-orange-50 text-[#c85a1c] flex items-center justify-center font-bold mb-3 shadow-2xs">
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#151923] mb-1.5 leading-snug group-hover:text-[var(--accent-500, #f36c21)] transition-colors">
                Search by Role
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal mb-4">
                Find positions by job title, department, or specialized hospitality skill.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#c75212] group-hover:text-[#da5710]">
              <span>Search the Directory</span>
              <span aria-hidden="true">↗</span>
            </span>
          </Link>

          {/* Card 2: Choose Destination */}
          <Link
            href="/jobs"
            className="group p-4 sm:p-5 rounded-xl border border-slate-200 border-t-4 border-t-[#426198] bg-gradient-to-b from-white to-[#fffaf6] shadow-2xs hover:shadow-lg hover:border-[#8da5cf] transition-all duration-300 hover:-translate-y-0.5 text-left flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#eef2fa] text-[#426198] flex items-center justify-center font-bold mb-3 shadow-2xs">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#151923] mb-1.5 leading-snug group-hover:text-[#426198] transition-colors">
                Choose a Destination
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal mb-4">
                Explore luxury properties across metros, coastal retreats, hill stations, and heritage cities.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#426198] group-hover:text-blue-700">
              <span>Choose Location</span>
              <span aria-hidden="true">↗</span>
            </span>
          </Link>

          {/* Card 3: Free Profile */}
          <Link
            href="/employee/register"
            className="group p-4 sm:p-5 rounded-xl border border-slate-200 border-t-4 border-t-[#287558] bg-gradient-to-b from-white to-[#fffaf6] shadow-2xs hover:shadow-lg hover:border-[#6bb092] transition-all duration-300 hover:-translate-y-0.5 text-left flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#e9f4ed] text-[#287558] flex items-center justify-center font-bold mb-3 shadow-2xs">
                <UserPlus className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#151923] mb-1.5 leading-snug group-hover:text-[#287558] transition-colors">
                Create Your Free Profile
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal mb-4">
                Join YesToJoin, build your digital hospitality CV, and receive direct interview invites.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#287558] group-hover:text-emerald-700">
              <span>Join Free</span>
              <span aria-hidden="true">↗</span>
            </span>
          </Link>
        </div>

        {/* Directory Note */}
        <p className="text-[11px] text-slate-400 mt-6 text-left font-medium">
          Current vacancies are viewed in the existing job directory. Verified opportunities updated daily.
        </p>
      </div>
    </section>
  );
}

