"use client";

import { useState, useEffect } from "react";
import "./landing.css";

// --- Preserved Navbar & Footer (As requested) ---
import { Navbar } from "./components/navbar/Navbar";
import { Footer } from "./components/footer/Footer";

// --- New Client Design Sections ---
import { ToplineBanner } from "./components/ToplineBanner";
import { NewHeroSection } from "./components/NewHeroSection";
import { GatewayCareers } from "./components/GatewayCareers";
import { PrinciplesBar } from "./components/PrinciplesBar";
import { MarketsJourney } from "./components/MarketsJourney";
import { CareerAreas } from "./components/CareerAreas";
import { WhyYesToJoin } from "./components/WhyYesToJoin";  
import { JobsDirectory } from "./components/JobsDirectory";
import { CareerJourneySteps } from "./components/CareerJourneySteps";
import { HowWeConnect } from "./components/HowWeConnect";
import { EmployerBanner } from "./components/EmployerBanner";
import { CommunityVoices } from "./components/CommunityVoices";
import { CareerGuideResources } from "./components/CareerGuideResources";
import { HomepageFAQ } from "./components/HomepageFAQ";

/**
 * LandingPage — NextGen YesToJoin Landing Page
 * Implements the client-approved redesign with 3-second brand intro,
 * interactive search, regional roadmap, and complete mobile responsiveness.
 */
export function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    Promise.resolve().then(() => setMounted(true));
  }, []);

  if (!mounted) return <div className="min-h-screen bg-[#f8f5f0]" />;

  return (
    <div className="landing-page-root min-h-screen bg-white text-slate-800 relative overflow-x-hidden">
      {/* Topline Regional Banner */}
      <ToplineBanner />

      {/* Preserved Production Header/Navbar */}
      <Navbar />

      <main className="relative">
        {/* 1. Hero Section + Live Search + Hawk-Eye Spotlight */}
        <NewHeroSection />

        {/* 2. Gateway to Career Opportunities (3 High-Impact Visual Cards) */}
        <GatewayCareers />

        {/* 3. 4 Hospitality Principles Bar */}
        <PrinciplesBar />

        {/* 4. Our Market Journey (Interactive Regional Map & Country Picker) */}
        <MarketsJourney />

        {/* 5. Careers Across Hospitality (8 Category Cards) */}
        <CareerAreas />

        {/* 6. Why Choose Us (3 Core Value Cards) */}
        <WhyYesToJoin />

        {/* 7. Explore Jobs Directory (Direct Action Cards) */}
        <JobsDirectory />

        {/* 8. Career Journey Steps (Dark Theme 01, 02, 03) */}
        <CareerJourneySteps />

        {/* 9. How We Connect (4-Step Workflow Grid 01..04) */}
        <HowWeConnect />

        {/* 10. For Employers & Recruiters Panel */}
        <EmployerBanner />

        {/* 11. Community Voices & Transparent Feedback */}
        <CommunityVoices />

        {/* 12. Career Guide Resources (Live Links to Blogs) */}
        <CareerGuideResources />

        {/* 13. Homepage FAQs (Got Questions? We Got Answers!) */}
        <HomepageFAQ />
      </main>

      {/* Preserved Production Footer */}
      <Footer />
    </div>
  );
}
