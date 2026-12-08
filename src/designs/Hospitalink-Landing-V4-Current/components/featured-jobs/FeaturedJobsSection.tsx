"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { Search, X, Briefcase, MapPin, IndianRupee, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui";
import { motion } from "framer-motion";
import { publicJobsApi } from "@/features/public-jobs/api/publicJobs.api";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface JobItem {
  id: number;
  title: string;
  company: string;
  avatar: string;
  description: string;
  type: string;
  experience: string;
  location: string;
  state: string;
  salary: string;
  department: string;
}

const COMPANY_IMAGES: Record<string, string> = {
  taj: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=200",
  oberoi: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=200",
  marriott: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=200",
  olive: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=200",
  bastian: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=200",
  itc: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=200",
  leela: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=200",
  soho: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=200",
  hyatt: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=200",
  farzi: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=200",
  "w hotel": "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=200",
  pco: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=200",
};

function getCompanyImage(companyName?: string, logoUrl?: string | null, fallbackIndex: number = 0): string {
  if (
    logoUrl &&
    logoUrl.trim() !== "" &&
    !logoUrl.includes("photo-150") &&
    !logoUrl.includes("photo-154") &&
    !logoUrl.includes("photo-1580") &&
    !logoUrl.includes("photo-1535") &&
    !logoUrl.includes("photo-1560") &&
    !logoUrl.includes("photo-1494") &&
    !logoUrl.includes("photo-1472") &&
    !logoUrl.includes("photo-1438")
  ) {
    return logoUrl;
  }
  const nameLower = (companyName || "").toLowerCase();
  for (const [key, url] of Object.entries(COMPANY_IMAGES)) {
    if (nameLower.includes(key)) return url;
  }
  const fallbackList = Object.values(COMPANY_IMAGES);
  return fallbackList[fallbackIndex % fallbackList.length];
}

const INITIAL_JOBS: JobItem[] = [
  {
    id: 101,
    title: "Head Chef",
    company: "The Taj Mahal Palace",
    avatar: COMPANY_IMAGES.taj,
    description: "Lead continental culinary operations, oversee kitchen brigade, craft seasonal luxury menus, and uphold top hygiene standards.",
    type: "Full-Time",
    experience: "6 Years",
    location: "Mumbai",
    state: "Maharashtra",
    salary: "₹55,000/Month",
    department: "Kitchen & Culinary",
  },
  {
    id: 102,
    title: "Head Barista",
    company: "Olive Bar & Kitchen",
    avatar: COMPANY_IMAGES.olive,
    description: "Specialty coffee brewing expert and latte artist overseeing high-volume bar counters, bean inventory, and signature drink menus.",
    type: "Full-Time",
    experience: "4 Years",
    location: "Goa",
    state: "Goa",
    salary: "₹35,000/Month",
    department: "F&B Service",
  },
  {
    id: 103,
    title: "Hotel Manager",
    company: "The Oberoi Grand",
    avatar: COMPANY_IMAGES.oberoi,
    description: "Oversee daily hotel operations, staff leadership, VIP guest satisfaction, revenue management, and property standards.",
    type: "Full-Time",
    experience: "8 Years",
    location: "New Delhi",
    state: "Delhi NCR",
    salary: "₹85,000/Month",
    department: "Hotel Management",
  },
  {
    id: 104,
    title: "F&B Manager",
    company: "Bastian Hospitality",
    avatar: COMPANY_IMAGES.bastian,
    description: "Manage fine dining restaurant logistics, beverage curation, service team training, and high-energy guest hospitality.",
    type: "Full-Time",
    experience: "5 Years",
    location: "Mumbai",
    state: "Maharashtra",
    salary: "₹65,000/Month",
    department: "F&B Service",
  },
  {
    id: 105,
    title: "Sous Chef",
    company: "JW Marriott Resort",
    avatar: COMPANY_IMAGES.marriott,
    description: "Support executive kitchen leadership in food preparation, fine dining station management, and inventory portion control.",
    type: "Full-Time",
    experience: "5 Years",
    location: "Jaipur",
    state: "Rajasthan",
    salary: "₹42,000/Month",
    department: "Kitchen & Culinary",
  },
  {
    id: 106,
    title: "Hotel Receptionist",
    company: "ITC Grand Chola",
    avatar: COMPANY_IMAGES.itc,
    description: "Manage front desk reservations, VIP check-ins, guest inquiries, and concierge services for luxury hotel suites.",
    type: "Full-Time",
    experience: "3 Years",
    location: "Bengaluru",
    state: "Karnataka",
    salary: "₹30,000/Month",
    department: "Front Office",
  },
  {
    id: 107,
    title: "Pastry Chef",
    company: "The Leela Palace",
    avatar: COMPANY_IMAGES.leela,
    description: "Design bespoke artisan pastries, desserts, bakery lines, and banquet confectionery presentations for 5-star dining.",
    type: "Full-Time",
    experience: "4 Years",
    location: "Udaipur",
    state: "Rajasthan",
    salary: "₹40,000/Month",
    department: "Kitchen & Culinary",
  },
  {
    id: 108,
    title: "Sommelier",
    company: "Soho House",
    avatar: COMPANY_IMAGES.soho,
    description: "Curate exclusive wine lists, craft pairings for multi-course meals, and host private cellar tasting experiences.",
    type: "Contract",
    experience: "6 Years",
    location: "Mumbai",
    state: "Maharashtra",
    salary: "₹50,000/Month",
    department: "F&B Service",
  },
  {
    id: 109,
    title: "Housekeeping Supervisor",
    company: "Hyatt Regency",
    avatar: COMPANY_IMAGES.hyatt,
    description: "Lead housekeeping floor crews, conduct room quality inspections, and ensure sanitization and guest amenity standards.",
    type: "Full-Time",
    experience: "4 Years",
    location: "Pune",
    state: "Maharashtra",
    salary: "₹28,000/Month",
    department: "Housekeeping",
  },
  {
    id: 110,
    title: "Restaurant Manager",
    company: "Farzi Cafe",
    avatar: COMPANY_IMAGES.farzi,
    description: "Drive floor operations, customer relations, staff scheduling, table turnover efficiency, and revenue targets.",
    type: "Full-Time",
    experience: "5 Years",
    location: "Delhi NCR",
    state: "Delhi NCR",
    salary: "₹48,000/Month",
    department: "Hotel Management",
  },
  {
    id: 111,
    title: "Guest Relations Officer",
    company: "W Hotel & Spa",
    avatar: COMPANY_IMAGES.w,
    description: "Dedicated point-of-contact for VIP arrivals, special event concierge coordination, and guest feedback resolution.",
    type: "Full-Time",
    experience: "3 Years",
    location: "Goa",
    state: "Goa",
    salary: "₹32,000/Month",
    department: "Front Office",
  },
  {
    id: 112,
    title: "Mixologist & Bartender",
    company: "PCO Speakeasy",
    avatar: COMPANY_IMAGES.pco,
    description: "Craft bespoke signature cocktails, manage bar inventory, and deliver engaging customer service in a luxury speakeasy.",
    type: "Full-Time",
    experience: "3 Years",
    location: "New Delhi",
    state: "Delhi NCR",
    salary: "₹38,000/Month",
    department: "F&B Service",
  },
];

function formatSalaryString(min?: number | null, max?: number | null, frequency?: string) {
  if (!min && !max) return "₹45,000/Month";
  const numMin = min ? Number(min) : undefined;
  const numMax = max ? Number(max) : undefined;
  const isAnnual = frequency === "annual" || (numMin && numMin > 200000);
  
  if (isAnnual) {
    const minL = numMin ? (numMin / 100000).toFixed(numMin % 100000 === 0 ? 0 : 1) : null;
    const maxL = numMax ? (numMax / 100000).toFixed(numMax % 100000 === 0 ? 0 : 1) : null;
    if (minL && maxL) return `₹${minL}-${maxL} LPA`;
    if (minL) return `₹${minL} LPA`;
    return `₹${maxL} LPA`;
  }

  const val = numMin || numMax || 35000;
  return `₹${Math.round(val).toLocaleString("en-IN")}/Month`;
}

function formatExpString(min?: number | null, max?: number | null) {
  if (min === null || min === undefined) return "3 Years";
  const num = Math.round(Number(min));
  if (num === 0) return "Fresher";
  return `${num} Years`;
}

export function FeaturedJobsSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [liveJobs, setLiveJobs] = useState<JobItem[]>(INITIAL_JOBS);

  const [stateFilters, setStateFilters] = useState<string[]>([
    "Maharashtra",
    "Goa",
    "Delhi NCR",
    "Rajasthan",
    "Karnataka",
  ]);

  const removeStateFilter = (stToRemove: string) => {
    setStateFilters(stateFilters.filter((s) => s !== stToRemove));
    if (selectedState === stToRemove) {
      setSelectedState(null);
    }
    setCurrentPage(1);
  };

  // Fetch live published jobs gracefully from API
  useEffect(() => {
    let isMounted = true;
    publicJobsApi
      .search({ limit: 12, sort_by: "latest" })
      .then((res) => {
        if (!isMounted || !res?.rows || res.rows.length === 0) return;
        const mapped = res.rows.map((item, idx) => {
          const primaryLoc = item.locations?.[0];
          const loc = primaryLoc ? primaryLoc.city : item.employer?.city || "Mumbai";
          const st = primaryLoc?.state || item.employer?.state || "Maharashtra";
          const companyName = item.employer?.company_name || item.employer?.business_name || "The Taj Mahal Palace";
          const fallbackJob = INITIAL_JOBS[idx % INITIAL_JOBS.length];

          return {
            id: item.id,
            title: item.title,
            company: companyName,
            avatar: getCompanyImage(companyName, item.employer?.logo_url, idx),
            description: item.role_summary || item.requirements || fallbackJob.description,
            type: item.employmentType?.name || "Full-Time",
            experience: formatExpString(item.experience_min, item.experience_max),
            location: loc,
            state: st,
            salary: formatSalaryString(item.salary_min, item.salary_max, item.salary_frequency),
            department: item.department?.name || "Hospitality",
          };
        });

        // Deduplicate and combine with initial catalog
        const seen = new Set<string>();
        const uniqueMapped: JobItem[] = [];
        for (const j of mapped) {
          const key = j.title.toLowerCase().trim();
          if (!seen.has(key)) {
            seen.add(key);
            uniqueMapped.push(j);
          }
        }
        const remaining = INITIAL_JOBS.filter((j) => !seen.has(j.title.toLowerCase().trim()));
        setLiveJobs([...uniqueMapped, ...remaining]);
      })
      .catch(() => {
        // Keep initial jobs
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredJobs = useMemo(() => {
    return liveJobs.filter((job) => {
      // State filter match
      if (selectedState) {
        const sel = selectedState.toLowerCase();
        const jobSt = (job.state || "").toLowerCase();
        const jobLoc = (job.location || "").toLowerCase();

        const matchesState =
          jobSt.includes(sel) ||
          jobLoc.includes(sel) ||
          (sel.includes("maharashtra") && (jobLoc.includes("mumbai") || jobLoc.includes("pune"))) ||
          (sel.includes("delhi") && (jobLoc.includes("delhi") || jobLoc.includes("noida") || jobLoc.includes("gurgaon"))) ||
          (sel.includes("rajasthan") && (jobLoc.includes("jaipur") || jobLoc.includes("udaipur"))) ||
          (sel.includes("karnataka") && (jobLoc.includes("bengaluru") || jobLoc.includes("bangalore"))) ||
          (sel.includes("goa") && jobLoc.includes("goa"));

        if (!matchesState) return false;
      }

      // Search query match
      const q = searchQuery.toLowerCase().trim();
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.state.toLowerCase().includes(q) ||
        job.type.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q)
      );
    });
  }, [liveJobs, searchQuery, selectedState]);

  const totalPages = Math.max(Math.ceil(filteredJobs.length / pageSize), 1);
  const activePage = Math.min(currentPage, totalPages);
  const startIndex = (activePage - 1) * pageSize;
  const paginatedJobs = filteredJobs.slice(startIndex, startIndex + pageSize);

  return (
    <section className="bg-white py-24 overflow-hidden flex flex-col items-center">
      <div className="max-w-[1200px] w-full px-5 flex flex-col items-start">
        
        {/* Eyebrow Tag */}
        <ScrollReveal>
          <span className="inline-block bg-slate-50 border border-slate-200 text-slate-500 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            Featured Jobs
          </span>
        </ScrollReveal>

        {/* Title */}
        <ScrollReveal className="w-full">
          <h2 className="text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] font-medium text-slate-900 tracking-tight leading-[1.15] max-w-[850px] mb-12 select-text">
            <motion.span
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.45, ease: easeOutExpo, delay: 0.02 }}
              className="bg-accent-500 text-white px-4 py-1.5 rounded-none inline-block mr-2 mb-2 sm:mb-0 shadow-sm align-middle"
            >
              {"Explore live openings".split(" ").map((word, wordIndex, arr) => {
                const prevWordsLength = arr.slice(0, wordIndex).reduce((acc, w) => acc + w.length, 0);
                return (
                  <span key={wordIndex} className="inline-block whitespace-nowrap">
                    {word.split("").map((char, charIndex) => {
                      const charOffset = prevWordsLength + charIndex;
                      return (
                        <motion.span
                          key={charIndex}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.02 + charOffset * 0.01, duration: 0.06 }}
                          className="inline-block"
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                    {wordIndex < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
                  </span>
                );
              })}
            </motion.span>{" "}
            at top hotels and restaurants across India!
          </h2>
        </ScrollReveal>

        {/* State Filters & Search Bar Row */}
        <ScrollReveal className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          
          {/* State Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {stateFilters.map((st) => {
              const isSelected = selectedState === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setSelectedState(isSelected ? null : st);
                    setCurrentPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 text-white shadow-sm border border-slate-900"
                      : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <MapPin className={`w-3 h-3 ${isSelected ? "text-accent-400" : "text-accent-500"}`} />
                  <span>{st}</span>
                  {isSelected ? (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedState(null);
                        setCurrentPage(1);
                      }}
                      className="p-0.5 hover:bg-slate-700 rounded-full"
                    >
                      <X className="w-3 h-3 text-slate-300 hover:text-white" />
                    </span>
                  ) : (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        removeStateFilter(st);
                      }}
                      className="p-0.5 hover:bg-slate-200 rounded-full"
                    >
                      <X className="w-3 h-3 text-slate-400" />
                    </span>
                  )}
                </button>
              );
            })}

            {selectedState && (
              <button
                type="button"
                onClick={() => {
                  setSelectedState(null);
                  setCurrentPage(1);
                }}
                className="text-xs text-accent-600 font-bold hover:underline ml-1 cursor-pointer"
              >
                Clear state
              </button>
            )}
          </div>

          {/* Search Keywords Box */}
          <div className="relative max-w-sm w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Keywords, Position, Location"
              className="w-full h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-md text-xs font-bold text-slate-700 placeholder-slate-400 focus:outline-none focus:border-accent-400 transition-colors"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

        </ScrollReveal>

        {/* Job Cards Grid */}
        <motion.div 
          key={`${currentPage}-${searchQuery}-${selectedState}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: easeOutExpo }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-12"
        >
          {paginatedJobs.map((job, idx) => (
            <motion.div
              key={`${job.id}-${job.title}`}
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{
                duration: 0.6,
                ease: easeOutExpo,
                delay: (idx % 3) * 0.07
              }}
              className="h-full"
            >
              <div 
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.closest("button") || target.closest("a")) return;
                  window.location.href = `/jobs/${job.id}`;
                }}
                className="group bg-white border border-slate-200/90 hover:border-accent-300/80 rounded-2xl p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full min-h-[350px] relative overflow-hidden cursor-pointer"
              >
                
                {/* Subtle top ambient accent bar on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-500 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Top Row: Hotel Logo + Company & Department Badge */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-orange-50/80 border border-slate-100 overflow-hidden shrink-0 shadow-2xs flex items-center justify-center">
                        <img
                          src={job.avatar}
                          alt={job.company}
                          onError={(e) => {
                            const target = e.currentTarget;
                            target.onerror = null;
                            target.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=200";
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold text-accent-700 tracking-wide block truncate">
                          {job.company}
                        </span>
                        <div className="flex items-center gap-1 text-slate-450 text-[11px] font-medium mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{job.location}</span>
                        </div>
                      </div>
                    </div>

                    <span className="shrink-0 bg-slate-100/90 text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-200/60">
                      {job.department}
                    </span>
                  </div>

                  {/* Job Title */}
                  <Link href={`/jobs/${job.id}`} className="block group/title">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-accent-600 transition-colors leading-snug mb-2.5 line-clamp-1">
                      {job.title}
                    </h3>
                  </Link>

                  {/* Description */}
                  <p className="text-slate-500 text-xs font-normal leading-relaxed line-clamp-2 mb-5">
                    {job.description}
                  </p>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-slate-100 pt-4 mt-auto">
                  {/* Highlight Specs Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-4">
                    <span className="inline-flex items-center gap-1 bg-slate-50 text-slate-600 border border-slate-200/70 text-[11px] font-semibold px-2.5 py-1 rounded-md">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {job.type}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-slate-50 text-slate-600 border border-slate-200/70 text-[11px] font-semibold px-2.5 py-1 rounded-md">
                      <Briefcase className="w-3 h-3 text-slate-400" />
                      {job.experience}
                    </span>
                  </div>

                  {/* Salary & Action Button Row */}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div>
                      <span className="text-[11px] font-medium text-slate-500 block">
                        Offered Pay
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {job.salary}
                      </span>
                    </div>

                    <Link
                      href={`/jobs/${job.id}`}
                      className="h-9 px-4 rounded-lg bg-accent-500 hover:bg-accent-600 active:bg-accent-700 text-white font-bold text-xs shadow-xs hover:shadow-md group/btn transition-all duration-200 cursor-pointer flex items-center gap-1.5"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>


        {/* Pagination Bar */}
        <ScrollReveal className="w-full flex items-center justify-between border-t border-slate-100 pt-6">
          <div className="text-xs font-bold text-slate-500">
            Page <span className="font-mono text-slate-900">{currentPage}</span> of {totalPages}
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`h-10 w-10 border border-slate-200 flex items-center justify-center rounded-none transition-all cursor-pointer shadow-sm ${
                currentPage === 1 ? "opacity-50 cursor-not-allowed bg-slate-50 text-slate-400" : "hover:bg-slate-50 text-slate-700"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            {currentPage < totalPages ? (
              <Button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                className="h-10 px-5 bg-accent-500 hover:bg-accent-600 text-white font-bold text-xs rounded-none shadow-sm flex items-center gap-1.5 transition-all cursor-pointer border-none"
              >
                <span>Next Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            ) : (
              <Button
                onClick={() => {
                  const url = selectedState
                    ? `/jobs?state=${encodeURIComponent(selectedState)}`
                    : "/jobs";
                  window.location.href = url;
                }}
                className="h-10 px-5 bg-accent-500 hover:bg-accent-600 text-white font-bold text-xs rounded-none shadow-sm flex items-center gap-1.5 transition-all cursor-pointer border-none"
              >
                <span>View More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            )}

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
