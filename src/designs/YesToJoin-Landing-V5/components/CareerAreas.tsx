"use client";

import React from "react";
import Link from "next/link";
import {
  Hotel,
  Utensils,
  Sparkles,
  Compass,
  Plane,
  TrendingUp,
  HeartHandshake,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

const CATEGORIES = [
  {
    title: "Hotels & Resorts",
    desc: "Front office, guest relations, rooms and luxury hotel operations.",
    icon: Hotel,
    bg: "bg-[#fff0e5]",
    color: "text-[#b95a20]",
    borderTop: "border-t-accent-500",
  },
  {
    title: "Food & Beverage",
    desc: "Chefs, culinary kitchens, fine dining service and mixology bars.",
    icon: Utensils,
    bg: "bg-[#eef2fa]",
    color: "text-[#426198]",
    borderTop: "border-t-[#426198]",
  },
  {
    title: "Housekeeping",
    desc: "Room care, public areas, linen services and housekeeping supervisors.",
    icon: Sparkles,
    bg: "bg-[#e9f4ed]",
    color: "text-[#287558]",
    borderTop: "border-t-[#287558]",
  },
  {
    title: "Travel & Tourism",
    desc: "Tour operations, destination advisors and curated guest experiences.",
    icon: Compass,
    bg: "bg-[#fff0e5]",
    color: "text-[#b95a20]",
    borderTop: "border-t-accent-500",
  },
  {
    title: "Cruise & Aviation",
    desc: "Passenger service, airline crews, airport lounges and luxury cruise lines.",
    icon: Plane,
    bg: "bg-[#eef2fa]",
    color: "text-[#426198]",
    borderTop: "border-t-[#426198]",
  },
  {
    title: "Sales & Revenue",
    desc: "Reservations, revenue management, brand marketing and B2B sales.",
    icon: TrendingUp,
    bg: "bg-[#e9f4ed]",
    color: "text-[#287558]",
    borderTop: "border-t-[#287558]",
  },
  {
    title: "Spa & Wellness",
    desc: "Holistic therapies, recreation, fitness and destination spa resorts.",
    icon: HeartHandshake,
    bg: "bg-[#fff0e5]",
    color: "text-[#b95a20]",
    borderTop: "border-t-accent-500",
  },
  {
    title: "Events & Banquets",
    desc: "Weddings, banquet operations, conventions and conference venues.",
    icon: CalendarDays,
    bg: "bg-[#eef2fa]",
    color: "text-[#426198]",
    borderTop: "border-t-[#426198]",
  },
];

export function CareerAreas() {
  return (
    <section id="career-areas" className="py-10 sm:py-13 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8 text-left">
          <div className="max-w-2xl">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-accent-500 block mb-1.5">
              Careers Across Hospitality
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151923] tracking-tight leading-tight">
              Find the Work That Feels Like You.
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              Explore key hospitality career sectors, find verified vacancies, and advance your professional journey.
            </p>
          </div>
          <Link
            href="/jobs"
            className="text-xs font-bold text-accent-500 hover:text-accent-700 inline-flex items-center gap-1 shrink-0 self-start sm:self-auto"
          >
            <span>Search All Careers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 8 Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.title}
                href={`/jobs?category=${encodeURIComponent(cat.title)}`}
                className="group relative min-h-[175px] p-4 sm:p-5 rounded-xl border border-slate-200 border-t-4 border-t-accent-500 bg-gradient-to-b from-white to-[#fffdfb] hover:border-[#ed9a62] hover:bg-[#fffaf6] shadow-2xs hover:shadow-lg hover:shadow-slate-900/6 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg ${cat.bg} ${cat.color} flex items-center justify-center font-bold shadow-2xs`}>
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-accent-500 group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <h3 className="text-sm font-extrabold text-[#171d28] mb-1 tracking-tight group-hover:text-accent-500 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    {cat.desc}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#c75212] group-hover:text-accent-700">
                  <span>Explore Roles</span>
                  <span aria-hidden="true">↗</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

