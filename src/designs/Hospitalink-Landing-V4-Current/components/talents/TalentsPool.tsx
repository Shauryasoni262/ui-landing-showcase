"use client";

import { useState } from "react";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { Search, X, Briefcase, MapPin, IndianRupee, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui";
import { motion } from "framer-motion";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Candidate {
  name: string;
  role: string;
  avatar: string;
  description: string;
  type: string;
  experience: string;
  location: string;
  rate: string;
}

const INITIAL_CANDIDATES: Candidate[] = [
  {
    name: "Ahmad Fahrozi",
    role: "Head Chef",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    description: "I have 6 years of experience running commercial kitchens, maintaining food safety standards, and crafting unique menus.",
    type: "Full-Time",
    experience: "6 Years",
    location: "London",
    rate: "₹45,000/Month",
  },
  {
    name: "Aulia Rahma",
    role: "Head Barista",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    description: "Experienced latte artist and specialty coffee manager with 4 years of experience managing busy cafe counters.",
    type: "Full-Time",
    experience: "4 Years",
    location: "Bali",
    rate: "₹250/Hour",
  },
  {
    name: "Rizwan Alif",
    role: "Hotel Receptionist",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    description: "Trilingual guest relations expert with 5+ years of experience managing reservations and front desk services at luxury hotels.",
    type: "Full-Time",
    experience: "5 Years",
    location: "Dubai",
    rate: "₹35,000/Month",
  },
  {
    name: "Danisa Putri",
    role: "Restaurant Manager",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
    description: "Proven operations manager with 5 years overseeing fine dining logistics, staff scheduling, and inventory controls.",
    type: "Full-Time",
    experience: "5 Years",
    location: "New York",
    rate: "₹60,000/Month",
  },
  {
    name: "Carlos Gomez",
    role: "F&B Director",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
    description: "Certified wine and dining director with a track record of elevating guest experiences in high-volume settings.",
    type: "Contract",
    experience: "8 Years",
    location: "Paris",
    rate: "₹500/Hour",
  },
  {
    name: "Julian Alvarez",
    role: "Sous Chef",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200",
    description: "Motivated pastry and cold kitchen specialist. Expert in prep-work, portion control, and plates formatting.",
    type: "Full-Time",
    experience: "7 Years",
    location: "Sydney",
    rate: "₹300/Hour",
  },
  {
    name: "Sarah Jenkins",
    role: "Guest Relations",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    description: "Dedicated guest services officer with 3+ years at premium resorts, specializing in VIP hospitality and check-in experiences.",
    type: "Full-Time",
    experience: "3 Years",
    location: "Singapore",
    rate: "₹38,000/Month",
  },
  {
    name: "Marcus Aurelius",
    role: "Pastry Chef",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    description: "Award-winning pastry chef with 10 years crafting high-end dessert menus, managing bake operations, and artisan presentation.",
    type: "Full-Time",
    experience: "10 Years",
    location: "Rome",
    rate: "₹55,000/Month",
  },
  {
    name: "Emily Zhang",
    role: "Sommelier",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
    description: "Certified wine professional with 5 years managing beverage lists, pairing courses, and organizing cellar curation for Michelin-star dining.",
    type: "Contract",
    experience: "5 Years",
    location: "Tokyo",
    rate: "₹450/Hour",
  },
  {
    name: "Michael Chen",
    role: "Head Chef",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    description: "Culinary operations leader with 8+ years designing innovative menus, managing kitchen staffing, and maintaining top hygiene ratings.",
    type: "Full-Time",
    experience: "8 Years",
    location: "Chicago",
    rate: "₹50,000/Month",
  },
  {
    name: "Sophia Loren",
    role: "Head Barista",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    description: "Passionate latte art specialist and customer service manager with 5 years experience at premium Italian espresso bars.",
    type: "Full-Time",
    experience: "5 Years",
    location: "Milan",
    rate: "₹280/Hour",
  },
  {
    name: "Rajesh Kumar",
    role: "Hotel Receptionist",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    description: "Front desk specialist with 4+ years in corporate hospitality, managing phone lines, guest bookings, and concierge services.",
    type: "Full-Time",
    experience: "4 Years",
    location: "Mumbai",
    rate: "₹22,000/Month",
  },
];

export function TalentsPool() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;
  const [searchQuery, setSearchQuery] = useState("");

  const [filters, setFilters] = useState<string[]>([
    "Head Chef",
    "Hotel Manager",
    "Head Barista",
    "F&B Manager",
  ]);

  const removeFilter = (filterToRemove: string) => {
    setFilters(filters.filter((f) => f !== filterToRemove));
    setCurrentPage(1);
  };

  const filteredCandidates = INITIAL_CANDIDATES.filter((cand) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      cand.name.toLowerCase().includes(q) ||
      cand.role.toLowerCase().includes(q) ||
      cand.description.toLowerCase().includes(q) ||
      cand.location.toLowerCase().includes(q) ||
      cand.type.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(Math.ceil(filteredCandidates.length / pageSize), 1);
  const activePage = Math.min(currentPage, totalPages);
  const startIndex = (activePage - 1) * pageSize;
  const paginatedCandidates = filteredCandidates.slice(startIndex, startIndex + pageSize);

  return (
    <section className="bg-white py-24 overflow-hidden flex flex-col items-center ">
      <div className="max-w-[1200px] w-full px-5 flex flex-col items-start">
        
        {/* Eyebrow Tag */}
        <ScrollReveal>
          <span className="inline-block bg-slate-50 border border-slate-200 text-slate-500 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            Talents Pool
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
              {"Hey, take a look".split(" ").map((word, wordIndex, arr) => {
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
            at this list of candidates that could be a great fit for you!
          </h2>
        </ScrollReveal>

        {/* Search & Filters Row */}
        <ScrollReveal className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          
          {/* Active Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <span
                key={filter}
                className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 text-xs font-bold text-slate-500 transition-colors"
              >
                {filter}
                <button
                  onClick={() => removeFilter(filter)}
                  className="hover:bg-slate-200 rounded-full p-0.5 transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3 text-slate-400" />
                </button>
              </span>
            ))}
          </div>

          {/* Search Keywords Dropdown */}
          <div className="relative max-w-sm w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Keywords, Position, Skills"
              className="w-full h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-md text-xs font-bold text-slate-700 placeholder-slate-400 focus:outline-none focus:border-accent-400 transition-colors"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

        </ScrollReveal>

        {/* Candidate Cards Grid */}
        <motion.div 
          key={`${currentPage}-${searchQuery}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: easeOutExpo }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-12"
        >
          {paginatedCandidates.map((cand, idx) => (
            <motion.div
              key={cand.name}
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{
                duration: 0.7,
                ease: easeOutExpo,
                delay: (idx % 3) * 0.08
              }}
              className="h-full"
            >
              <div className="bg-white border border-slate-200/80 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full min-h-[340px]">
                
                <div>
                  {/* Card Header (Avatar + Name) */}
                  <div className="flex items-center gap-4.5 mb-5">
                    <img
                      src={cand.avatar}
                      alt={cand.name}
                      className="w-12 h-12 rounded-full object-cover shadow-sm bg-slate-100"
                    />
                    <div>
                      <h4 className="text-base font-bold text-slate-900 leading-none select-text">{cand.name}</h4>
                      <span className="text-xs text-slate-450 font-bold mt-1.5 block select-text">{cand.role}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-550 text-xs font-semibold leading-relaxed mb-6 select-text">
                    {cand.description}
                  </p>
                </div>

                {/* Specs / Attributes Grid */}
                <div className="border-t border-slate-100 pt-4.5">
                  <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 mb-6">
                    
                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span className="select-text">{cand.type}</span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                      <span className="select-text">{cand.experience}</span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span className="select-text">{cand.location}</span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                      <IndianRupee className="w-3.5 h-3.5 text-slate-400" />
                      <span className="select-text font-semibold">{cand.rate}</span>
                    </div>

                  </div>

                  {/* More Information Button */}
                  <Button
                    variant="outline"
                    className="w-full h-10 border border-slate-200 hover:border-slate-350 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-none shadow-sm transition-all cursor-pointer"
                  >
                    More Information
                  </Button>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Pagination Bar */}
        <ScrollReveal className="w-full flex items-center justify-between border-t border-slate-100 pt-6">
          <div className="text-xs font-bold text-slate-500 ">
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
            <Button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`h-10 px-5 bg-accent-500 hover:bg-accent-600 text-white font-bold text-xs rounded-none shadow-sm flex items-center gap-1.5 transition-all cursor-pointer border-none ${
                currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <span>Next Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
