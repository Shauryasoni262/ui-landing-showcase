"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { CheckCircle2, BarChart3, Users, Settings, Zap } from "lucide-react";

const TABS = [
  {
    id: "ai-matching",
    title: "AI Matching Engine",
    desc: "Instantly score candidates against your requirements based on specific hospitality skills.",
    icon: <Zap className="w-5 h-5" />,
    imageText: "Hospitality+Chef+Screening",
    imageUrl: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=1200" // Hospitality managers reviewing tablet
  },
  {
    id: "ats",
    title: "Hospitality ATS",
    desc: "Manage high-volume hiring for your property without the chaos.",
    icon: <Settings className="w-5 h-5" />,
    imageText: "Hotel+Front+Desk+Hiring",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200" // Luxury Hotel Front Desk
  },
  {
    id: "talent-pool",
    title: "Talent Pooling",
    desc: "Build a pipeline of interested talent before you even post a job.",
    icon: <Users className="w-5 h-5" />,
    imageText: "Waitstaff+Team",
    imageUrl: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200" // Professional Waitstaff
  },
  {
    id: "analytics",
    title: "Property Analytics",
    desc: "Data-driven insights to fill your hospitality roles faster.",
    icon: <BarChart3 className="w-5 h-5" />,
    imageText: "Hotel+Revenue+Meeting",
    imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200" // Hotel Management Meeting
  }
];

export function SourcingSuite() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);

  const activeContent = TABS.find(t => t.id === activeTab) || TABS[0];

  return (
    <section id="features" className="relative py-12 md:py-24 lg:py-32 bg-secondary-50 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-secondary-200" />
      
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 relative z-10">
        
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12 md:mb-16 lg:mb-24">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-6 border border-primary-100">
            Intelligent Sourcing Suite
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-secondary-900 mb-4 md:mb-6 tracking-tight leading-[1.15] md:leading-[1.1]">
            Specialized tools for <br />
            <span className="text-[#1FA1D9]">hospitality excellence.</span>
          </h2>
          <p className="text-base sm:text-lg text-secondary-600 max-w-xl mx-auto">
            Everything you need to source, screen, and hire top hospitality talent in one place.
          </p>
        </ScrollReveal>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center lg:items-start">
          
          {/* Tabs Navigation (Left) */}
          <div className="w-full lg:w-1/3 flex flex-col gap-4">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex flex-col text-left p-6 rounded-2xl transition-all duration-300 border ${
                    isActive 
                      ? "bg-white border-primary-200 shadow-lg shadow-primary-500/10" 
                      : "bg-transparent border-transparent hover:bg-white/60 hover:border-secondary-200"
                  }`}
                >
                  {/* Active Indicator Glow */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeTabIndicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-primary-500 rounded-r-full"
                    />
                  )}
                  
                  <div className={`flex items-center gap-4 mb-3 ${isActive ? "text-primary-500" : "text-secondary-500"}`}>
                    <div className={`p-2 rounded-lg ${isActive ? "bg-primary-50" : "bg-secondary-100"}`}>
                      {tab.icon}
                    </div>
                    <h3 className={`font-bold text-lg ${isActive ? "text-secondary-900" : "text-secondary-700"}`}>
                      {tab.title}
                    </h3>
                  </div>
                  
                  {isActive && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="text-secondary-600 text-sm leading-relaxed"
                    >
                      {tab.desc}
                    </motion.p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Image Display (Right) */}
          <div className="w-full lg:w-2/3">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-secondary-200 bg-white shadow-2xl landing-card-glow">
              {/* Browser Mockup Header */}
              <div className="absolute top-0 inset-x-0 h-10 bg-secondary-100 border-b border-secondary-200 flex items-center px-4 z-20">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="mx-auto w-1/3 h-5 bg-white rounded flex items-center justify-center border border-secondary-200">
                  <span className="text-[10px] text-secondary-400 font-medium">spodia.com/dashboard</span>
                </div>
              </div>
              
              <div className="absolute inset-0 pt-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full bg-secondary-50 flex items-center justify-center p-3 md:p-8"
                  >
                    {/* Real images from Unsplash */}
                    <img 
                      src={activeContent.imageUrl} 
                      alt={activeContent.title}
                      className="w-full h-full object-cover rounded-lg shadow-sm border border-secondary-200"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
