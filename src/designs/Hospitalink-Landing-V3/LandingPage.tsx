"use client";

import { useState, useEffect } from "react";
import "./landing.css";

// --- V1 Components ---
import { Navbar } from "./components/navbar/Navbar";
import { HeroSection } from "./components/hero/HeroSection";
import { TrustBar } from "./components/trust/TrustBar";
import { SourcingSuite } from "./components/sourcing-suite/SourcingSuite";
import { PlatformExplainer } from "./components/platform/PlatformExplainer";
import { DualBenefitsSection } from "./components/employee-section/EmployeeSection";
import { HowItWorks } from "./components/how-it-works/HowItWorks";
import { PlatformStats } from "./components/stats/PlatformStats";
import { Testimonials } from "./components/testimonials/Testimonials";
import { FAQSection } from "./components/faq/FAQSection";
import { CTABanner } from "./components/cta-banner/CTABanner";
import { Footer } from "./components/footer/Footer";

// --- V2 Components ---
import { V2LandingPage } from "./components/v2/V2LandingPage";
import { V3LandingPage } from "./components/v3/V3LandingPage";

/**
 * LandingPage — Main compositor for the Spodia landing page.
 * Includes a bottom-left toggle to switch between V1, V2, and V3 designs.
 */
export function LandingPage() {
  const [version, setVersion] = useState<"v1" | "v2" | "v3">("v1"); // Default to V1 for iterative improvements
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-[#FAF9F6]" />; // Prevent SSR mismatch

  const cycleVersion = () => {
    if (version === "v1") setVersion("v2");
    else if (version === "v2") setVersion("v3");
    else setVersion("v1");
  };

  const versionLabels = {
    v1: "V1 (Standard)",
    v2: "V2 (Editorial)",
    v3: "V3 (Upcoming)",
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      


      {version === "v3" ? (
        <V3LandingPage currentVersion={version} onCycleVersion={cycleVersion} />
      ) : version === "v2" ? (
        <V2LandingPage currentVersion={version} onCycleVersion={cycleVersion} />
      ) : (
        <>
          <Navbar currentVersion={version} onCycleVersion={cycleVersion} />
          <main>
            <HeroSection />
            <TrustBar />
            <SourcingSuite />
            <PlatformExplainer />
            <DualBenefitsSection />
            <HowItWorks />
            <PlatformStats />
            <Testimonials />
            <FAQSection />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
