"use client";

import { V3Navbar } from "./V3Navbar";
import { V3Hero } from "./V3Hero";
import { V3HelpSection } from "./V3HelpSection";
import { V3HighlightSection } from "./V3HighlightSection";
import { V3EnterpriseHighlight } from "./V3EnterpriseHighlight";
import { V3TeamSection } from "./V3TeamSection";
import { V3Testimonial } from "./V3Testimonial";
import { V3Services } from "./V3Services";
import { V3Footer } from "./V3Footer";
import { Ticker } from "../shared/AnimationPrimitives";

/**
 * V3 Landing Page — Playful & Elegant Design
 * Inspired by the "Healpoint" design with floating elements and serif typography.
 */
export function V3LandingPage({ currentVersion, onCycleVersion }: { currentVersion?: string; onCycleVersion?: () => void }) {
  return (
    <main className="bg-[#FAF9F6] min-h-screen">
      <V3Navbar currentVersion={currentVersion} onCycleVersion={onCycleVersion} />
      <V3Hero />
      
      {/* Proof Strip / Ticker */}
      <section className="py-12 border-y border-secondary-100 bg-white/50 backdrop-blur-sm">
        <Ticker speed={50}>
          {["Marriott Hotels", "Hilton Group", "Radisson Blu", "Hyatt Regency", "Four Seasons", "ITC Hotels", "Taj Hotels"].map((brand) => (
            <span key={brand} className="text-2xl lg:text-3xl font-serif text-secondary-300 font-bold uppercase tracking-widest mx-8">
              {brand}
            </span>
          ))}
        </Ticker>
      </section>

      <V3HelpSection />
      <V3HighlightSection />
      <V3TeamSection />
      <V3EnterpriseHighlight />
      <V3Testimonial />
      <V3Services />

      <V3Footer />
    </main>
  );
}
