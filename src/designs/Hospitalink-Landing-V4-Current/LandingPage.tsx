"use client";

import { useState, useEffect } from "react";
import "./landing.css";

// --- Components ---
import { Navbar } from "./components/navbar/Navbar";
import { HeroSection } from "./components/hero/HeroSection";
import { FeaturedJobsSection } from "./components/featured-jobs/FeaturedJobsSection";
import { HowItWorks } from "./components/how-it-works/HowItWorks";
import { WhyChooseUs } from "./components/why-choose-us/WhyChooseUs";
import { PricingSection } from "./components/pricing/PricingSection";
import { TalentsPool } from "./components/talents/TalentsPool";
import { Testimonials } from "./components/testimonials/Testimonials";
import { Gateway } from "./components/gateway/Gateway";
import { FAQSection } from "./components/faq/FAQSection";
import { Footer } from "./components/footer/Footer";

/**
 * LandingPage — Main compositor for the redesigned Hospitalink landing page.
 */
export function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    Promise.resolve().then(() => setMounted(true));
  }, []);

  if (!mounted) return <div className="min-h-screen bg-white" />; // Prevent SSR mismatch

  return (
    <div className="min-h-screen bg-white text-slate-800 relative overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedJobsSection />
        <HowItWorks />
        <TalentsPool />
        <Testimonials />
        <WhyChooseUs />
        <PricingSection />
        <FAQSection />
        <Gateway />
      </main>
      <Footer />
    </div>
  );
}

