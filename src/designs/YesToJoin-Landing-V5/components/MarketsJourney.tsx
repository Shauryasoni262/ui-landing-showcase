"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

type MarketKey = "india" | "southAsia" | "southEastAsia" | "global";

interface MarketConfig {
  key: MarketKey;
  label: string;
  status: string;
  title: string;
  desc: string;
  head: string;
  sub: string;
  phase: string;
  image: string;
  countries: Array<{ flag: string; name: string; tag: string }>;
}

const MARKETS_DATA: Record<MarketKey, MarketConfig> = {
  india: {
    key: "india",
    label: "India · Launch focus",
    status: "Phase 1 · Launch focus",
    title: "India first.\nBuilt to grow.",
    desc: "Build relevance with Indian hospitality employers and job seekers first, while making the platform ready for regional expansion.",
    head: "Start with India",
    sub: "Our first focus for employer onboarding and candidate discovery.",
    phase: "Launch focus",
    image: "/images/landing/india-golden-welcome.png",
    countries: [{ flag: "🇮🇳", name: "India", tag: "Launch focus" }],
  },
  southAsia: {
    key: "southAsia",
    label: "South Asia · First expansion",
    status: "First regional expansion",
    title: "Neighbours first.\nStronger together.",
    desc: "The first regional expansion group includes Nepal, Bangladesh, Bhutan and Sri Lanka.",
    head: "First regional expansion",
    sub: "Nepal, Bangladesh, Bhutan and Sri Lanka.",
    phase: "Expansion group",
    image: "/images/landing/india-hospitality-sunset.png",
    countries: [
      { flag: "🇳🇵", name: "Nepal", tag: "First expansion group" },
      { flag: "🇧🇩", name: "Bangladesh", tag: "First expansion group" },
      { flag: "🇧🇹", name: "Bhutan", tag: "First expansion group" },
      { flag: "🇱🇰", name: "Sri Lanka", tag: "First expansion group" },
    ],
  },
  southEastAsia: {
    key: "southEastAsia",
    label: "Southeast Asia · Next wave",
    status: "Next expansion wave",
    title: "Next stop:\nSoutheast Asia.",
    desc: "Prepare the experience for Thailand, Indonesia, Malaysia and Vietnam as the network expands market by market.",
    head: "Southeast Asia · Next wave",
    sub: "Planned markets; live availability is not implied.",
    phase: "Roadmap",
    image: "/images/landing/hotel-luxury-exterior.png",
    countries: [
      { flag: "🇹🇭", name: "Thailand", tag: "Planned next wave" },
      { flag: "🇮🇩", name: "Indonesia", tag: "Planned next wave" },
      { flag: "🇲🇾", name: "Malaysia", tag: "Planned next wave" },
      { flag: "🇻🇳", name: "Vietnam", tag: "Planned next wave" },
    ],
  },
  global: {
    key: "global",
    label: "Global · Long-term outlook",
    status: "Long-term direction",
    title: "Local roots.\nGlobal outlook.",
    desc: "A hospitality career platform designed to grow internationally as employer participation and live vacancy coverage mature.",
    head: "A global outlook, built in stages",
    sub: "Expansion follows employer participation, real vacancies and local readiness.",
    phase: "Long-term vision",
    image: "/images/landing/hospitality-team-lobby.png",
    countries: [
      { flag: "🇮🇳", name: "India", tag: "Launch focus" },
      { flag: "🌏", name: "South Asia", tag: "First expansion group" },
      { flag: "🌴", name: "Southeast Asia", tag: "Planned next wave" },
      { flag: "🌐", name: "More markets", tag: "Future market" },
    ],
  },
};

export function MarketsJourney() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<MarketKey>("india");
  const [selectedCountry, setSelectedCountry] = useState("India");

  const current = MARKETS_DATA[activeTab];

  const handleCountryClick = (countryName: string) => {
    setSelectedCountry(countryName);
    const locationInput = document.getElementById("locationInput");
    if (locationInput) {
      (locationInput as HTMLInputElement).value = countryName;
    }
  };

  return (
    <section id="markets" className="py-10 sm:py-13 bg-[#f8f9fa] border-b border-slate-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-5 sm:mb-6 text-left">
          <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#f36c21] block mb-1.5">
            Our Market Journey
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#151923] tracking-tight leading-tight">
            Rooted here. Ready for what’s next.
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            India is the launch focus. South Asia is the first regional expansion group; Southeast Asia
            follows as the next wave. These describe the rollout plan, not live vacancy availability.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap mb-4 sm:mb-5">
          {(Object.keys(MARKETS_DATA) as MarketKey[]).map((key) => {
            const tab = MARKETS_DATA[key];
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={cn(
                  "px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border cursor-pointer",
                  isActive
                    ? "bg-[#f36c21] text-white border-[#f36c21] shadow-sm shadow-orange-500/25 hover:bg-[#e05a13] hover:border-[#e05a13]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-orange-300 hover:text-slate-900"
                )}
              >
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    isActive ? "bg-white" : "bg-slate-400"
                  )}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Market Layout: Left Feature + Right Country Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
          {/* Left Feature Card with Photo */}
          <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[330px] rounded-xl overflow-hidden p-5 sm:p-6 flex flex-col justify-between text-left text-white shadow-md shadow-slate-900/8">
            {/* Background Image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.image}
              alt={current.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-slate-950/20" />

            {/* Status Pill */}
            <div className="relative z-10 self-start">
              <span className="inline-block px-2.5 py-0.5 rounded bg-white/95 text-slate-800 text-[10px] font-extrabold uppercase tracking-wider shadow-2xs">
                {current.status}
              </span>
            </div>

            {/* Feature Content */}
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight mb-1.5 whitespace-pre-line tracking-tight">
                {current.title}
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed max-w-sm mb-3">
                {current.desc}
              </p>
              <a
                href="#searchForm"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#ffc49d] hover:text-white transition-colors"
              >
                <span>Explore market</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Country Panel */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col justify-between text-left">
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-4 pb-2.5 border-b border-slate-100">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                    {current.head}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{current.sub}</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold uppercase tracking-wide shrink-0">
                  {current.phase}
                </span>
              </div>

              {/* Dynamic Content: India Mode vs Multi-Country Grid */}
              {activeTab === "india" ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  {/* Primary Country Card */}
                  <button
                    type="button"
                    onClick={() => handleCountryClick("India")}
                    className="md:col-span-5 p-3.5 rounded-lg border-2 border-[#f0b78d] bg-gradient-to-br from-[#fff4eb] to-white flex flex-col justify-center text-left transition-all hover:shadow-2xs cursor-pointer"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xl">🇮🇳</span>
                      <div>
                        <strong className="text-base font-black text-slate-900 block leading-tight">
                          India
                        </strong>
                        <small className="text-[10px] font-bold text-[#9a4a17] block">
                          Phase 1 · Launch focus
                        </small>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-normal">
                      The primary market for hospitality employer onboarding and candidate discovery.
                    </p>
                  </button>

                  {/* Side Details */}
                  <div className="md:col-span-7 flex flex-col gap-2">
                    <div className="p-3 rounded-lg border border-slate-200 bg-[#fbfcfd] text-left">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-1">
                        <Sparkles className="w-3 h-3 text-[#216e55]" />
                        <span>Built around Indian hospitality</span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed mb-1.5">
                        Start with the roles employers need and the careers candidates are searching for.
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {["Hotels & Resorts", "Food & Beverage", "Travel & Tourism", "Guest Services"].map(
                          (c) => (
                            <span
                              key={c}
                              className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold"
                            >
                              {c}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg border border-[#f1d6c3] bg-[#fffaf6] text-left">
                      <b className="text-[10px] font-bold text-slate-800 block mb-0.5">
                        Next regional expansion markets
                      </b>
                      <div className="flex flex-wrap gap-1 text-[10px] text-slate-600 font-medium">
                        <span>🇳🇵 Nepal</span>
                        <span>·</span>
                        <span>🇧🇩 Bangladesh</span>
                        <span>·</span>
                        <span>🇧🇹 Bhutan</span>
                        <span>·</span>
                        <span>🇱🇰 Sri Lanka</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {current.countries.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => handleCountryClick(c.name)}
                      className={cn(
                        "p-2.5 rounded-lg border flex items-center justify-between text-left transition-all cursor-pointer",
                        selectedCountry === c.name
                          ? "border-[#f4b98f] bg-[#fff9f4] shadow-2xs"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xl shrink-0">{c.flag}</span>
                        <div className="min-w-0">
                          <strong className="text-xs font-bold text-slate-900 block truncate">
                            {c.name}
                          </strong>
                          <small className="text-[10px] text-slate-400 block truncate">
                            {c.tag}
                          </small>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Actions & Note */}
            <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Link
                  href="/jobs"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151923] text-white text-[11px] font-bold hover:bg-slate-800 transition-colors"
                >
                  <span>Explore job search</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <Link
                  href="/employer/register"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#f1c4a7] text-[#b74d12] text-[11px] font-bold hover:bg-orange-50 transition-colors"
                >
                  <span>Post a job for free</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">
                Search results depend on published vacancies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

