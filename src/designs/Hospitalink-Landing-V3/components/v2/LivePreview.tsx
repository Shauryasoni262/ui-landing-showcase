"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import Image from "next/image";
import { Search, Bell, Filter, Plus, MoreVertical, LayoutDashboard, Users, Calendar, Settings } from "lucide-react";

export function LivePreview() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-white relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        
        <ScrollReveal className="text-center mb-10 md:mb-16 relative z-20">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-secondary-900 mb-4 tracking-tight">
            See the platform in action.
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-secondary-500 max-w-2xl mx-auto px-4 font-medium leading-relaxed">
            A beautiful, intuitive interface that your hiring managers will actually want to use.
          </p>
        </ScrollReveal>

        <div className="relative min-h-[400px] sm:min-h-[500px] lg:h-[700px] w-full flex items-center justify-center">
          
          {/* Background Glows (Subtle) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] aspect-square bg-blue-50/50 rounded-full blur-[100px] md:blur-[120px] -z-10" />

          {/* Central Detailed Mockup */}
          <ScrollReveal 
            direction="up" 
            className="relative lg:absolute z-10 w-full max-w-[1100px] bg-white rounded-[1.5rem] md:rounded-[2.5rem] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.1)] border border-secondary-100 overflow-hidden flex flex-col h-auto lg:h-[600px]"
          >
            {/* Fake Browser Toolbar */}
            <div className="h-10 md:h-12 bg-secondary-50/50 border-b border-secondary-100 flex justify-between items-center px-4 md:px-6 shrink-0">
              <div className="flex gap-1.5 md:gap-2">
                <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-400/30" />
                <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-amber-400/30" />
                <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-400/30" />
              </div>
              <div className="bg-white px-3 md:px-4 py-1 md:py-1.5 rounded-lg border border-secondary-100 text-[8px] md:text-[10px] font-bold text-secondary-400 uppercase tracking-widest truncate max-w-[150px] md:max-w-none text-center">
                spodia.app/dashboard
              </div>
              <div className="w-8 md:w-12 h-1.5 md:h-2 rounded-full bg-secondary-100" />
            </div>

            <div className="flex flex-1 bg-white overflow-hidden min-h-[450px] lg:min-h-0">
              {/* Detailed Sidebar - Hidden on Mobile */}
              <div className="hidden sm:flex w-20 md:w-24 border-r border-secondary-50 bg-secondary-50/30 flex-col items-center py-8 md:py-10 gap-8 md:gap-10 shrink-0">
                <div className="flex flex-col items-center gap-1.5 group cursor-pointer">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-[#2EA3D3] flex items-center justify-center text-white shadow-lg shadow-[#2EA3D3]/20">
                    <LayoutDashboard className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <span className="text-[8px] md:text-[10px] font-black text-[#2EA3D3] uppercase tracking-wider">Home</span>
                </div>

                <div className="flex flex-col items-center gap-1.5 opacity-40 hover:opacity-100 transition-opacity cursor-pointer">
                  <Users className="w-4 h-4 md:w-5 md:h-5 text-secondary-500" />
                  <span className="text-[8px] md:text-[9px] font-bold text-secondary-500 uppercase tracking-wider">Talent</span>
                </div>

                <div className="flex flex-col items-center gap-1.5 opacity-40 hover:opacity-100 transition-opacity cursor-pointer">
                  <Calendar className="w-4 h-4 md:w-5 md:h-5 text-secondary-500" />
                  <span className="text-[8px] md:text-[9px] font-bold text-secondary-500 uppercase tracking-wider">Jobs</span>
                </div>

                <div className="flex flex-col items-center gap-1.5 opacity-40 hover:opacity-100 transition-opacity cursor-pointer">
                  <Settings className="w-4 h-4 md:w-5 md:h-5 text-secondary-500" />
                  <span className="text-[8px] md:text-[9px] font-bold text-secondary-500 uppercase tracking-wider">Settings</span>
                </div>

                <div className="mt-auto flex flex-col items-center gap-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-secondary-100 flex items-center justify-center">
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-secondary-300" />
                  </div>
                </div>
              </div>

              {/* Main App Content */}
              <div className="flex-1 flex flex-col min-w-0">
                {/* Header Section */}
                <div className="px-5 py-5 md:px-8 md:py-6 lg:px-10 flex flex-col xs:flex-row justify-between items-center gap-4 border-b border-secondary-50 shrink-0">
                  <div className="text-center xs:text-left">
                    <h4 className="text-lg md:text-xl font-bold text-secondary-900 tracking-tight">Talent Matching</h4>
                    <p className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest mt-0.5">24 Active Positions</p>
                  </div>
                  <div className="flex items-center gap-2 md:gap-4 w-full xs:w-auto">
                    <div className="hidden md:flex h-10 w-40 bg-secondary-50 rounded-xl border border-secondary-100 px-4 items-center gap-2">
                      <Search className="w-4 h-4 text-secondary-300" />
                      <div className="h-2 w-12 bg-secondary-200 rounded-full" />
                    </div>
                    <button className="h-9 w-9 md:h-10 md:w-10 bg-white border border-secondary-100 rounded-xl flex items-center justify-center shrink-0">
                      <Bell className="w-4 h-4 text-secondary-400" />
                    </button>
                    <button className="h-9 md:h-10 flex-1 xs:flex-none px-4 md:px-6 bg-[#2EA3D3] text-white rounded-xl text-xs md:text-sm font-bold flex items-center justify-center gap-2 whitespace-nowrap">
                      <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                      New Post
                    </button>
                  </div>
                </div>

                {/* Candidate Grid/List */}
                <div className="p-5 md:p-8 lg:p-10 bg-[#fafafa]/50 flex-1 overflow-y-auto lg:overflow-hidden">
                  <div className="flex flex-wrap justify-between items-center gap-4 mb-6 md:mb-8">
                    <div className="flex gap-2 md:gap-4">
                      <div className="px-3 py-1.5 md:px-4 md:py-2 bg-white border border-secondary-100 rounded-lg md:rounded-xl text-[10px] md:text-xs font-bold text-secondary-600 flex items-center gap-2">
                        <Filter className="w-3 md:w-3.5 h-3 md:h-3.5" /> Filter
                      </div>
                      <div className="px-3 py-1.5 md:px-4 md:py-2 bg-white border border-secondary-100 rounded-lg md:rounded-xl text-[10px] md:text-xs font-bold text-secondary-900 whitespace-nowrap">
                        Top Matches
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 md:space-y-4">
                    {[
                      { name: "Alex Rivera", role: "Executive Chef", match: "98%", status: "Interviewing", color: "bg-amber-100 text-amber-600" },
                      { name: "Sarah Miller", role: "General Manager", match: "96%", status: "Offer Sent", color: "bg-green-100 text-green-600" },
                      { name: "James Wilson", role: "F&B Director", match: "92%", status: "Screening", color: "bg-blue-100 text-[#2EA3D3]" },
                      { name: "Elena K.", role: "Spa Director", match: "89%", status: "Hired", color: "bg-secondary-900 text-white" },
                    ].map((row, i) => (
                      <div key={i} className="bg-white p-4 md:p-5 rounded-xl md:rounded-2xl border border-secondary-50 shadow-sm flex flex-col xs:flex-row items-center justify-between gap-4 group hover:border-[#2EA3D3] transition-all duration-300">
                        <div className="flex items-center gap-4 md:gap-5 w-full xs:w-auto">
                          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-secondary-50 border border-secondary-100 shrink-0" />
                          <div className="min-w-0">
                            <div className="font-bold text-secondary-900 text-sm md:text-base tracking-tight truncate">{row.name}</div>
                            <div className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest truncate">{row.role}</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between xs:justify-end gap-6 md:gap-10 lg:gap-16 w-full xs:w-auto">
                          <div className="text-left xs:text-right">
                            <div className="text-[9px] font-black text-secondary-300 uppercase tracking-widest mb-0.5">Match</div>
                            <div className="text-base md:text-lg font-black text-[#2EA3D3]">{row.match}</div>
                          </div>
                          <div className={`px-3 md:px-4 py-1.5 rounded-lg md:rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-wider ${row.color} whitespace-nowrap`}>
                            {row.status}
                          </div>
                          <MoreVertical className="hidden xs:block w-4 h-4 text-secondary-200" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Floating UI Elements - Optimized for responsiveness */}
          <ScrollReveal 
            direction="left" 
            delay={0.4}
            className="absolute z-30 left-4 md:left-10 lg:-left-20 bottom-4 lg:top-1/2 lg:-translate-y-1/2 hidden md:block"
          >
            <div className="bg-white p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] shadow-2xl border border-secondary-100 w-[240px] md:w-[280px]">
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-secondary-50 border-2 border-[#2EA3D3]" />
                <div>
                  <h5 className="font-bold text-secondary-900 text-sm">Marcus Chen</h5>
                  <p className="text-[10px] md:text-xs font-bold text-[#2EA3D3]">Recommended</p>
                </div>
              </div>
              <div className="space-y-2 md:space-y-3 mb-5 md:mb-6">
                <div className="flex justify-between text-[10px] md:text-xs font-bold text-secondary-400">
                  <span>Experience</span>
                  <span className="text-secondary-900">12 Years</span>
                </div>
                <div className="w-full h-1.5 bg-secondary-50 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-[#2EA3D3]" />
                </div>
              </div>
              <button className="w-full py-2.5 md:py-3 bg-secondary-900 text-white rounded-lg md:rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-[#2EA3D3] transition-colors">
                View Profile
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal 
            direction="right" 
            delay={0.6}
            className="absolute z-30 right-4 md:right-10 lg:-right-10 top-4 lg:top-1/3 hidden md:block"
          >
            <div className="bg-[#2EA3D3] p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl text-white w-[220px] md:w-[260px]">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2 md:mb-3">Analytics</div>
              <div className="text-3xl md:text-4xl font-black mb-2 md:mb-3 leading-none">98%</div>
              <p className="text-[10px] md:text-sm font-bold opacity-90 leading-tight">Match accuracy across the property portfolio.</p>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
