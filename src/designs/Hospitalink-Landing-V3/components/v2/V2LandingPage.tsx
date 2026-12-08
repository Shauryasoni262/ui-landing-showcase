"use client";

import { Navbar } from "../navbar/Navbar";
import { HeroSection } from "../hero/HeroSection";
import { FeatureStory } from "./FeatureStory";
import { SplitAsymmetrical } from "./SplitAsymmetrical";
import { CategoryShowcase } from "./CategoryShowcase";
import { HowItWorks } from "./HowItWorks";
import { LivePreview } from "./LivePreview";
import { EditorialTestimonials } from "./EditorialTestimonials";
import { EditorialCTA } from "./EditorialCTA";
import { V2Footer } from "./V2Footer";

/**
 * V2 Landing Page — Editorial Layout
 */
export function V2LandingPage({ currentVersion, onCycleVersion }: { currentVersion?: string; onCycleVersion?: () => void }) {
  return (
    <main className="bg-white">
      <Navbar currentVersion={currentVersion} onCycleVersion={onCycleVersion} />
      <HeroSection />
      <FeatureStory />
      <SplitAsymmetrical />
      <CategoryShowcase />
      <HowItWorks />
      <LivePreview />
      <EditorialTestimonials />
      <EditorialCTA />
      <V2Footer />
    </main>
  );
}
