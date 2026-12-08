"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const GATEWAY_ITEMS = [
  {
    title: "Hotels & Resorts",
    category: "Hotels & Resorts",
    label: "Guest experience",
    desc: "Explore guest services, front office, rooms, and luxury resort operations.",
    cta: "Explore Hotel Careers",
    image: "/images/landing/hotel-reception-frontdesk.png",
    alt: "Professional hotel reception and 5-star guest services hospitality setting",
  },
  {
    title: "Food & Beverage",
    category: "Food & Beverage",
    label: "Food & creativity",
    desc: "Discover culinary, kitchen, fine dining restaurant, and food-service careers.",
    cta: "Explore Food Careers",
    image: "/images/landing/culinary-chef-kitchen.png",
    alt: "Professional executive chef preparing fine dining in culinary kitchen",
  },
  {
    title: "Travel & Tourism",
    category: "Travel & Tourism",
    label: "Travel & experiences",
    desc: "Find pathways across travel services, tour operations, and guest experiences.",
    cta: "Explore Travel Careers",
    image: "/images/landing/travel-tourism-consultation.png",
    alt: "Professional travel agency advisors and curated guest experiences",
  },
];

export function GatewayCareers() {
  return (
    <section id="gateway-careers" className="py-10 sm:py-13 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-6 sm:mb-8 text-left">
          <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-accent-500 block mb-1.5">
            Your Next Chapter Starts Here
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#151923] tracking-tight leading-tight">
            Your Gateway to Career Opportunities
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Explore the many paths within hospitality—from welcoming guests to creating memorable food
            and travel experiences.
          </p>
        </div>

        {/* 3 Gateway Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
          {GATEWAY_ITEMS.map((item) => (
            <Link
              key={item.title}
              href={`/jobs?category=${encodeURIComponent(item.category)}`}
              className="group relative min-h-[270px] rounded-xl overflow-hidden shadow-md shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 flex flex-col justify-end p-5 border border-slate-200 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Background Image with Zoom */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

              {/* Card Content */}
              <div className="relative z-10 text-left text-white">
                <span className="inline-block px-2.5 py-0.5 rounded bg-white/90 text-slate-800 text-[10px] font-extrabold uppercase tracking-wider mb-2">
                  {item.label}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white mb-1 tracking-tight group-hover:text-orange-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-3.5 line-clamp-2 font-normal">
                  {item.desc}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#ffc49d] group-hover:text-white transition-colors">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

