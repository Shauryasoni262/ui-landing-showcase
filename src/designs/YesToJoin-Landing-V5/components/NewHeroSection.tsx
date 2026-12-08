"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Sparkles,
  MapPin,
  Layers,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Compass,
  Briefcase,
  Users,
  PlusCircle,
  Building2,
  ChevronDown,
  Check,
  X,
  Hotel,
  Utensils,
  CalendarDays,
  HeartHandshake,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { publicJobsApi, type TrendingJobsData } from "@/features/public-jobs";
import { masterDataApi } from "@/lib/api/public/master.api";

const DEFAULT_POPULAR_PILLS = [
  "Executive Chef",
  "Front Office Manager",
  "Housekeeping Supervisor",
  "F&B Associate",
  "Guest Relations",
  "Banquet Manager",
];

const DEFAULT_CAREER_AREAS = [
  "Hotels & Resorts",
  "Food & Beverage",
  "Housekeeping",
  "Front Office",
  "Travel & Tourism",
  "Sales & Marketing",
  "Spa & Wellness",
  "Events & Banquets",
];

function getDepartmentIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes("food") || n.includes("f&b") || n.includes("kitchen") || n.includes("chef") || n.includes("bar")) return Utensils;
  if (n.includes("housekeeping") || n.includes("clean")) return Sparkles;
  if (n.includes("front office") || n.includes("guest") || n.includes("reception") || n.includes("hotel")) return Hotel;
  if (n.includes("event") || n.includes("banquet")) return CalendarDays;
  if (n.includes("sales") || n.includes("marketing") || n.includes("revenue")) return TrendingUp;
  if (n.includes("spa") || n.includes("wellness")) return HeartHandshake;
  if (n.includes("travel") || n.includes("tour")) return Compass;
  return Briefcase;
}

export function NewHeroSection() {
  const router = useRouter();
  const [mode, setMode] = useState<"jobs" | "talent">("jobs");
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("India");
  const [category, setCategory] = useState("");
  const [selectedDeptId, setSelectedDeptId] = useState<number | null>(null);

  // Custom Category Dropdown state
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [categoryFilterText, setCategoryFilterText] = useState("");
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  
  // Dynamic API state
  const [trending, setTrending] = useState<TrendingJobsData | null>(null);
  const [departments, setDepartments] = useState<Array<{ id: number; name: string }>>([]);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;

    // 1. Fetch live trending stats & categories from Backend
    publicJobsApi.getTrending()
      .then((data) => {
        if (isMounted && data) {
          setTrending(data);
        }
      })
      .catch(() => {
        // Fallback to defaults
      });

    // 2. Fetch master active departments from Admin Master Data
    masterDataApi.getDepartments()
      .then((res: any) => {
        const list = Array.isArray(res) ? res : res?.data || [];
        if (isMounted && list.length > 0) {
          setDepartments(list.map((d: any) => ({ id: d.id, name: d.name })));
        }
      })
      .catch(() => {
        // Fallback
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch live autocomplete suggestions on typing keyword
  useEffect(() => {
    const q = keyword.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(() => {
      publicJobsApi.suggest(q)
        .then((items) => {
          if (Array.isArray(items)) {
            setSuggestions(items);
          }
        })
        .catch(() => {
          setSuggestions([]);
        });
    }, 250);

    return () => clearTimeout(timer);
  }, [keyword]);

  // Handle clicking outside suggestions and category dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(e.target as Node)) {
        setIsCategoryOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowSuggestions(false);
        setIsCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "talent") {
      const talentParams = new URLSearchParams();
      if (keyword.trim()) talentParams.set("role", keyword.trim());
      if (category) talentParams.set("department", category);
      const tQuery = talentParams.toString();
      router.push(tQuery ? `/employer/register?${tQuery}` : "/employer/register");
      return;
    }

    const params = new URLSearchParams();
    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location.trim() && location.trim().toLowerCase() !== "india") {
      params.set("city", location.trim());
    }
    if (selectedDeptId) {
      params.set("department_id", String(selectedDeptId));
    }
    if (category) {
      params.set("department", category);
      params.set("category", category);
    }

    const query = params.toString();
    router.push(query ? `/jobs?${query}` : "/jobs");
  };

  const handlePillClick = (term: string) => {
    setKeyword(term);
    setShowSuggestions(false);
    const searchEl = document.getElementById("searchForm");
    if (searchEl) {
      searchEl.scrollIntoView({ behavior: "smooth", block: "center" });
      const inputEl = document.getElementById("keywordInput");
      if (inputEl) (inputEl as HTMLInputElement).focus();
    }
  };

  const availableDepartments = departments.length > 0
    ? departments
    : DEFAULT_CAREER_AREAS.map((name, idx) => ({ id: idx + 1, name }));

  const filteredDepartments = categoryFilterText.trim()
    ? availableDepartments.filter((d) =>
        d.name.toLowerCase().includes(categoryFilterText.trim().toLowerCase())
      )
    : availableDepartments;

  const totalJobsDisplay = trending?.totalActiveJobs ? `${trending.totalActiveJobs}+` : "380+";
  const totalEmployersDisplay = trending?.totalEmployers ? `${trending.totalEmployers}+` : "25+";

  const popularPills = trending?.topDepartments && trending.topDepartments.length > 0
    ? trending.topDepartments.slice(0, 6).map((d) => d.name)
    : DEFAULT_POPULAR_PILLS;

  return (
    <section className="bg-[#f8f5f0] pt-6 sm:pt-8 pb-8 sm:pb-10 border-b border-[#e8ded4] relative overflow-hidden w-full max-w-full">
      {/* Decorative Background Rings */}
      <div className="absolute -right-32 -top-40 w-[550px] h-[550px] rounded-full border border-[#e4d9ca] shadow-[0_0_0_40px_#e4d9ca18,0_0_0_80px_#e4d9ca10] pointer-events-none hidden lg:block" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── Hero Grid: Copy & Photo ───────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="md:col-span-7 space-y-4 text-center md:text-left">
            {/* Brand Positioning Eyebrow */}
            <div className="hidden md:inline-flex flex-wrap sm:flex-nowrap items-center justify-center md:justify-start gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-[#fff9f3] border border-[#f0d7c4] text-[#86522f] text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase max-w-full">
              <span className="w-2 h-2 rounded-full bg-accent-500 shadow-[0_0_0_4px_#f36c2122] shrink-0" />
              <span className="shrink-0">NextGen Hospitality Job Portal</span>
              <span className="hidden sm:inline text-slate-300">|</span>
              <span className="text-[#a94d16] font-semibold normal-case block sm:inline">
                Made With Love in <strong>India</strong>, for the <em>World.</em>
              </span>
            </div>

            {/* Main Hero Headline */}
            <h1 className="text-[28px] xs:text-[34px] sm:text-[40px] md:text-[44px] lg:text-[52px] font-bold text-[#151923] tracking-[-1px] sm:tracking-[-1.5px] lg:tracking-[-2px] leading-[1.18] sm:leading-[1.1] max-w-[660px] mx-auto md:mx-0">
              Explore Hospitality Jobs Across{" "}
              <span className="text-accent-500">
                India &amp; Southeast Asia.
              </span>
            </h1>

            {/* Copy Description */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto md:mx-0 font-normal">
              Connect with leading hotels, fine dining restaurants, and luxury resorts across India. Discover verified hospitality career opportunities with {totalJobsDisplay} live openings and {totalEmployersDisplay} verified employer partners.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-0.5">
              <Link
                href="/jobs"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg bg-accent-500 text-white text-sm font-extrabold shadow-md shadow-accent-500/20 hover:bg-accent-600 active:bg-accent-700 hover:-translate-y-0.5 transition-all"
              >
                <span>Explore Hospitality Jobs</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="/employer/register"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg bg-white border border-slate-300 text-slate-800 text-sm font-extrabold hover:bg-slate-50 hover:border-slate-400 hover:-translate-y-0.5 transition-all shadow-xs"
              >
                <span>I’m Hiring Talent</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            {/* Proof Badge */}
            <div className="flex items-center justify-center md:justify-start gap-2.5 pt-1 text-xs text-slate-500">
              <div className="w-7 h-7 rounded-full bg-white border border-[#e8ded4] text-accent-500 flex items-center justify-center shrink-0 shadow-2xs font-bold text-xs">
                ✦
              </div>
              <div className="text-left text-[11px] leading-snug">
                <strong className="text-[#151923] font-bold block">
                  Built for Hospitality. Designed for Growth.
                </strong>
                <span>For early-career professionals, experienced talent, and verified luxury brands.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Art & Photo with 1deg Tilt */}
          <div className="md:col-span-5 relative flex items-center justify-center pt-3 md:pt-0">
            <div className="relative w-full max-w-[460px] h-[350px] sm:h-[400px]">
              {/* Photo Card with Luxury Resort */}
              <div className="relative w-[92%] mx-auto h-[96%] rounded-2xl overflow-hidden shadow-xl shadow-stone-800/15 transform rotate-1 border-2 border-white bg-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/landing/hospitality-team-portrait.png"
                  alt="Hospitality Brings the World Together - YesToJoin"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

                {/* Photo Caption */}
                <div className="absolute bottom-16 sm:bottom-20 left-4 sm:left-5 right-4 sm:right-5 text-white text-left pointer-events-none">
                  <small className="text-[10px] uppercase tracking-widest text-orange-200 font-extrabold block mb-1">
                    A World of Opportunities
                  </small>
                  <h2 className="text-base sm:text-xl font-bold leading-tight tracking-tight text-white drop-shadow-sm">
                    Hospitality Brings<br />the World Together.
                  </h2>
                </div>
              </div>

              {/* Float Top Right Badge */}
              <div className="absolute top-2 sm:top-3 right-0 sm:-right-2 bg-white border border-[#ead9cb] rounded-lg px-3 py-2 flex items-center gap-2 shadow-lg shadow-slate-900/8 z-10 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="w-7 h-7 rounded-md bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-sm">
                  ◎
                </div>
                <div className="text-left">
                  <strong className="text-[11px] font-bold text-slate-900 block leading-tight">
                    Starting with India
                  </strong>
                  <small className="text-[9px] text-slate-500 font-medium block">
                    Our First Growth Market
                  </small>
                </div>
              </div>

              {/* Float Bottom Left Badge */}
              <div className="absolute -bottom-2 sm:-bottom-3 left-1 sm:-left-2 bg-white border border-[#ead9cb] rounded-lg px-3 py-2 flex items-center gap-2 shadow-lg shadow-slate-900/8 z-10 animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-[290px] sm:max-w-[300px]">
                <div className="w-7 h-7 rounded-md bg-orange-50 text-accent-500 flex items-center justify-center shrink-0 font-bold text-sm">
                  ↗
                </div>
                <div className="text-left">
                  <strong className="text-[11px] font-bold text-slate-900 block leading-tight">
                    Open to the Region
                  </strong>
                  <small className="text-[9px] text-slate-500 font-medium block truncate">
                    India · Nepal · Bangladesh · Bhutan · Sri Lanka
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Search Container Box ──────────────────────────────── */}
        <form
          id="searchForm"
          onSubmit={handleSearch}
          className="mt-6 sm:mt-7 bg-white border border-[#f1b58c] border-t-4 border-t-accent-500 rounded-xl shadow-lg shadow-slate-900/6 p-3.5 sm:p-4 text-left"
        >
          {/* Search Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 mb-2.5 border-b border-[#eaded4]">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider text-[#c75212] uppercase mb-0.5">
                <Search className="w-3 h-3 text-accent-500" />
                <span>{mode === "jobs" ? "Find Jobs" : "Recruit Hospitality Talent"}</span>
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#151923] tracking-tight">
                {mode === "jobs"
                  ? "Find Your Next Hospitality Job."
                  : "Find Hospitality Talent for Your Team."}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                {mode === "jobs"
                  ? `Search verified positions across ${totalJobsDisplay} vacancies and ${totalEmployersDisplay} luxury employers.`
                  : "Start hiring verified hospitality professionals across luxury hotels & restaurants."}
              </p>
            </div>

            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-0.5 min-w-[110px] px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-center">
              <strong className="text-[11px] font-black text-emerald-800 tracking-wider">
                {mode === "jobs" ? "100% FREE" : "FREE JOB POSTING"}
              </strong>
              <span className="text-[9px] font-semibold text-emerald-600">
                {mode === "jobs" ? "For Job Seekers" : "For Employers"}
              </span>
            </div>
          </div>

          {/* Switcher & Caption */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
            <div className="inline-flex p-0.5 rounded-md bg-slate-100 border border-slate-200 self-start">
              <button
                type="button"
                onClick={() => setMode("jobs")}
                className={cn(
                  "px-3 py-1 rounded text-xs font-bold transition-all cursor-pointer",
                  mode === "jobs"
                    ? "bg-[#151923] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                Find a Job
              </button>
              <button
                type="button"
                onClick={() => setMode("talent")}
                className={cn(
                  "px-3 py-1 rounded text-xs font-bold transition-all cursor-pointer",
                  mode === "talent"
                    ? "bg-[#151923] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                Find Talent
              </button>
            </div>
            <span className="text-[11px] text-slate-500 font-medium">
              {mode === "jobs"
                ? "Search by Role, City, or Career Area."
                : "Continue to Employer Onboarding with Zero Upfront Fees."}
            </span>
          </div>

          {/* 3 Fields Input Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 border border-slate-200 rounded-lg overflow-visible divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-white shadow-2xs relative">
            {/* Field 1: Role / Keyword */}
            <div className="md:col-span-4 p-2.5 sm:p-3 relative" ref={suggestionsRef}>
              <label
                htmlFor="keywordInput"
                className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-0.5"
              >
                {mode === "jobs" ? "Role or Keyword" : "Talent / Role Needed"}
              </label>
              <input
                id="keywordInput"
                type="text"
                value={keyword}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setKeyword(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder={mode === "jobs" ? "e.g. Executive Chef, Front Desk, F&B Manager" : "e.g. Sous Chef, Housekeeping Executive"}
                className="w-full text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                autoComplete="off"
              />

              {/* Autocomplete Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200/90 rounded-xl shadow-xl z-50 overflow-hidden divide-y divide-slate-100 max-h-64 overflow-y-auto">
                  {suggestions.map((item: any, idx: number) => {
                    const title = typeof item === "string" ? item : (item?.title || "");
                    const subtitle = typeof item === "object" && item
                      ? [item.department, item.employer_name, item.city].filter(Boolean).join(" • ")
                      : "";

                    return (
                      <button
                        key={item?.id || idx}
                        type="button"
                        onClick={() => {
                          setKeyword(title);
                          setShowSuggestions(false);
                        }}
                        className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-slate-800 hover:bg-orange-50/80 hover:text-accent-600 transition-colors flex items-center justify-between group cursor-pointer"
                      >
                        <div className="min-w-0 pr-2">
                          <span className="block font-bold text-slate-900 group-hover:text-accent-600 truncate">
                            {title}
                          </span>
                          {subtitle && (
                            <span className="block text-[11px] text-slate-400 group-hover:text-slate-600 font-normal truncate mt-0.5">
                              {subtitle}
                            </span>
                          )}
                        </div>
                        <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-accent-500 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Field 2: City or Country */}
            <div className="md:col-span-3 p-2.5 sm:p-3">
              <label
                htmlFor="locationInput"
                className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-0.5"
              >
                City or Region
              </label>
              <input
                id="locationInput"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Goa, Mumbai, Delhi NCR, Jaipur"
                className="w-full text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
            </div>

            {/* Field 3: Career Area (Custom Dropdown) */}
            <div className="md:col-span-3 p-2.5 sm:p-3 relative" ref={categoryDropdownRef}>
              <label
                id="careerAreaLabel"
                className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-0.5"
              >
                Career Area
              </label>

              {/* Custom Trigger Button */}
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isCategoryOpen}
                aria-labelledby="careerAreaLabel"
                onClick={() => {
                  setIsCategoryOpen((prev) => !prev);
                  setShowSuggestions(false);
                }}
                className={cn(
                  "w-full flex items-center justify-between text-left text-xs font-semibold rounded-md py-0.5 focus:outline-none transition-colors cursor-pointer group",
                  category ? "text-[#151923]" : "text-slate-600 hover:text-slate-900"
                )}
              >
                <div className="flex items-center gap-1.5 truncate pr-2">
                  {category ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-500 shrink-0" />
                      <span className="truncate font-bold text-slate-900">{category}</span>
                    </>
                  ) : (
                    <span className="text-slate-500 font-medium truncate">All Career Areas</span>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0 text-slate-400 group-hover:text-slate-600">
                  {category && (
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCategory("");
                        setSelectedDeptId(null);
                      }}
                      className="p-0.5 hover:text-red-500 rounded hover:bg-slate-100 transition-colors"
                      title="Clear selection"
                    >
                      <X className="w-3 h-3" />
                    </span>
                  )}
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200",
                      isCategoryOpen && "rotate-180 text-accent-500"
                    )}
                  />
                </div>
              </button>

              {/* Custom Dropdown Menu Panel */}
              {isCategoryOpen && (
                <div
                  role="listbox"
                  className="absolute left-0 right-0 md:left-auto md:right-0 md:w-[280px] top-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden divide-y divide-slate-100 animate-in fade-in zoom-in-95 duration-150"
                >
                  {/* Quick Search inside dropdown if more than 5 options */}
                  {availableDepartments.length > 5 && (
                    <div className="p-2 bg-slate-50/80 border-b border-slate-100">
                      <div className="relative flex items-center">
                        <Search className="w-3 h-3 text-slate-400 absolute left-2 pointer-events-none" />
                        <input
                          type="text"
                          value={categoryFilterText}
                          onChange={(e) => setCategoryFilterText(e.target.value)}
                          placeholder="Filter career areas..."
                          className="w-full pl-7 pr-2 py-1 text-[11px] bg-white border border-slate-200 rounded-md text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-accent-500 font-medium"
                          onClick={(e) => e.stopPropagation()}
                        />
                        {categoryFilterText && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCategoryFilterText("");
                            }}
                            className="absolute right-2 text-slate-400 hover:text-slate-600 text-xs"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Options List */}
                  <div className="max-h-60 overflow-y-auto py-1 text-left divide-y divide-slate-50">
                    {/* Option 0: All Career Areas */}
                    {!categoryFilterText && (
                      <button
                        type="button"
                        onClick={() => {
                          setCategory("");
                          setSelectedDeptId(null);
                          setIsCategoryOpen(false);
                          setCategoryFilterText("");
                        }}
                        className={cn(
                          "w-full px-3 py-2 text-left text-xs transition-colors flex items-center justify-between cursor-pointer group",
                          !category
                            ? "bg-accent-50/80 text-accent-600 font-bold"
                            : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            "w-6 h-6 rounded-md flex items-center justify-center shrink-0",
                            !category ? "bg-accent-500 text-white" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                          )}>
                            <Layers className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="block text-xs leading-tight">All Career Areas</span>
                            <span className="block text-[10px] text-slate-400 font-normal">Show all verified openings</span>
                          </div>
                        </div>
                        {!category && <Check className="w-3.5 h-3.5 text-accent-500 shrink-0" />}
                      </button>
                    )}

                    {/* Department Items */}
                    {filteredDepartments.map((dept) => {
                      const isSelected = category === dept.name || selectedDeptId === dept.id;
                      const DeptIcon = getDepartmentIcon(dept.name);
                      return (
                        <button
                          key={dept.id ?? dept.name}
                          type="button"
                          onClick={() => {
                            setCategory(dept.name);
                            setSelectedDeptId(dept.id ?? null);
                            setIsCategoryOpen(false);
                            setCategoryFilterText("");
                          }}
                          className={cn(
                            "w-full px-3 py-2 text-left text-xs transition-colors flex items-center justify-between cursor-pointer group",
                            isSelected
                              ? "bg-accent-50/80 text-accent-600 font-bold"
                              : "text-slate-700 hover:bg-orange-50/50 hover:text-accent-600"
                          )}
                        >
                          <div className="flex items-center gap-2 truncate pr-2">
                            <div className={cn(
                              "w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors",
                              isSelected
                                ? "bg-accent-500 text-white"
                                : "bg-slate-100 text-slate-500 group-hover:bg-orange-100 group-hover:text-accent-600"
                            )}>
                              <DeptIcon className="w-3.5 h-3.5" />
                            </div>
                            <span className="truncate leading-tight">{dept.name}</span>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-accent-500 shrink-0" />}
                        </button>
                      );
                    })}

                    {filteredDepartments.length === 0 && (
                      <div className="px-3 py-4 text-center text-xs text-slate-400">
                        No career areas matching &quot;{categoryFilterText}&quot;
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 p-1.5 flex items-stretch">
              <button
                type="submit"
                className="w-full py-2.5 md:py-0 px-3.5 rounded-md bg-accent-500 hover:bg-accent-600 active:bg-accent-700 text-white text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 shadow-sm shadow-accent-500/20 cursor-pointer"
              >
                <span>{mode === "jobs" ? "Search Jobs" : "Post a Job Free"}</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          {/* Popular Search Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-3">
            <span className="text-[11px] font-bold text-slate-500">Popular Searches:</span>
            {popularPills.map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => handlePillClick(pill)}
                className="px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50 hover:bg-orange-50 hover:border-orange-300 text-slate-700 hover:text-accent-600 text-[11px] font-bold transition-all cursor-pointer"
              >
                {pill}
              </button>
            ))}
          </div>
        </form>

        {/* ─── Hawk-Eye Free-Start Spotlight ─────────────────────── */}
        <div className="mt-5 sm:mt-6 relative overflow-hidden rounded-xl border border-[#f0c7a8] bg-gradient-to-r from-[#fffaf6] via-white to-[#fff1e7] p-4 sm:p-5 shadow-md shadow-orange-500/5 text-left">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#b44f13] mb-0.5">
                <span className="w-4 h-4 rounded-full border border-[#efb68f] bg-white flex items-center justify-center text-[10px] font-bold">
                  ◎
                </span>
                <span>Hawk-Eye Free-Start Spotlight</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#151923] tracking-tight">
                Two Ways to Get Started. <em className="text-accent-500 not-italic">Both Free.</em>
              </h2>
            </div>
            <span className="inline-flex items-center self-start sm:self-center px-2.5 py-1 rounded-md bg-[#151923] text-white text-[10px] font-extrabold tracking-wider uppercase">
              Free to Get Started
            </span>
          </div>

          {/* Two Offer Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-3.5">
            {/* Seeker Card (Dark) */}
            <article className="p-4 sm:p-4.5 rounded-lg bg-[#151923] text-white border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-6 h-6 rounded-md bg-white/10 text-orange-300 flex items-center justify-center text-xs font-bold">
                      ⌕
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300">
                      For Job Seekers
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-accent-500 text-white text-[10px] font-extrabold">
                    100% FREE
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold leading-tight text-white mb-1.5">
                  Find Your Next Role. <em className="text-[#ffad78] not-italic">Start for Free.</em>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  Create your profile, explore hospitality opportunities across luxury resorts and
                  hotels, and take the next step in your career.
                </p>
              </div>
              <Link
                href="/employee/register"
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-md bg-accent-500 hover:bg-accent-600 active:bg-accent-700 text-white text-xs font-extrabold transition-all self-start"
              >
                <span>Join as a Job Seeker</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>

            {/* Employer Card (Light/Orange) */}
            <article className="p-4 sm:p-4.5 rounded-lg bg-white border border-[#efd3bf] text-[#151923] flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-6 h-6 rounded-md bg-orange-50 text-[#c85a1c] flex items-center justify-center text-xs font-bold">
                      ＋
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                      For Employers
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold">
                    FREE JOB POSTING
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold leading-tight text-[#151923] mb-1.5">
                  Your Next Great Hire.{" "}
                  <em className="text-accent-500 not-italic">Post a Job for Free.</em>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  Introduce your vacancy to hospitality talent and start building your team with
                  YesToJoin. Verified direct candidate applications.
                </p>
              </div>
              <Link
                href="/employer/register"
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-md bg-[#151923] hover:bg-slate-800 text-white text-xs font-extrabold transition-all self-start"
              >
                <span>Post a Job for Free</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          </div>

          <p className="text-[10px] text-slate-400 mt-2.5 font-medium">
            Free access and job-posting eligibility are subject to YesToJoin’s published terms and
            account policies.
          </p>
        </div>
      </div>
    </section>
  );
}
