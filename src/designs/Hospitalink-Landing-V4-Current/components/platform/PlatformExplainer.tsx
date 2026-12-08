"use client";

import { ScrollReveal, ScrollStagger, StaggerItem } from "../shared/AnimationPrimitives";
import { MoveRight } from "lucide-react";
import Image from "next/image";

/**
 * Platform Explainer — Bento grid layout with placeholder images
 * and Hospitalink brand colors in a clean light theme.
 */
export function PlatformExplainer() {
  return (
    <section id="features" className="relative py-12 md:py-24 lg:py-32 bg-secondary-50 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-100 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-orange-50 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10 px-4">

        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="bg-white text-primary-600 px-5 py-1.5 rounded-full text-sm font-bold tracking-wide mb-6 border border-secondary-200 shadow-sm backdrop-blur-sm">
            The Hospitalink Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-secondary-900 mb-4 md:mb-6 tracking-tight leading-[1.15] md:leading-[1.1]">
            Designed to build <br className="hidden md:block" />
            <span className="text-[#1FA1D9]">
              world-class teams
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-secondary-600 font-medium max-w-2xl px-4">
            A unified platform for tracking, matching, and communicating with hospitality talent.
          </p>
        </ScrollReveal>

        {/* Bento Grid */}
        <ScrollStagger staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          
          {/* Card 1: Large Span */}
          <StaggerItem className="md:col-span-2">
            <div className="h-full group relative rounded-[2rem] sm:rounded-3xl overflow-hidden bg-white border border-secondary-200 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:border-secondary-300 hover:shadow-md flex flex-col justify-between min-h-[320px] sm:min-h-[350px] md:min-h-[400px]">
              <div className="relative z-10 w-full md:w-3/5 mb-8">
                <h3 className="text-3xl font-bold text-secondary-900 mb-4">Built for Hospitality</h3>
                <p className="text-secondary-600 leading-relaxed text-lg">
                  Find and manage verified professionals in one searchable database, built for hotels and restaurants.
                </p>
              </div>
              <div className="relative md:absolute md:right-0 md:bottom-0 w-full md:w-[45%] h-56 md:h-[70%] mt-6 md:mt-0 translate-y-0 md:translate-y-8 md:translate-x-8 group-hover:md:translate-y-4 transition-transform duration-500">
                <Image 
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" 
                  alt="Hospitality Database" 
                  fill
                  className="rounded-2xl md:rounded-tl-2xl md:rounded-br-none shadow-xl border md:border-t md:border-l border-secondary-200 opacity-90 group-hover:opacity-100 transition-opacity object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                />
              </div>
            </div>
          </StaggerItem>

          {/* Card 2: Vertical */}
          <StaggerItem>
            <div className="h-full group relative rounded-3xl overflow-hidden bg-white border border-secondary-200 shadow-sm p-6 lg:p-8 transition-all hover:border-secondary-300 hover:shadow-md flex flex-col min-h-[300px]">
              <div className="relative z-10 mb-8">
                <h3 className="text-2xl font-bold text-secondary-900 mb-4">Privacy First</h3>
                <p className="text-secondary-600 leading-relaxed">
                  Candidates control their data. You get verified results through a secure hiring pipeline.
                </p>
              </div>
              <div className="mt-auto w-full relative h-48 flex justify-center group-hover:-translate-y-2 transition-transform duration-500">
                <Image 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" 
                  alt="Privacy Controls" 
                  fill
                  className="rounded-t-xl shadow-md border-t border-x border-secondary-200 object-cover object-top !w-4/5 !mx-auto !relative"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
            </div>
          </StaggerItem>

          {/* Card 3: Horizontal */}
          <StaggerItem>
            <div className="h-full group relative rounded-3xl overflow-hidden bg-white border border-secondary-200 shadow-sm p-6 lg:p-8 transition-all hover:border-secondary-300 hover:shadow-md min-h-[300px] flex flex-col">
              <div className="relative z-10 mb-8">
                <h3 className="text-2xl font-bold text-secondary-900 mb-3">AI-assisted Screening</h3>
                <p className="text-secondary-600 leading-relaxed">
                  Rank incoming candidates based on skills and property culture fit.
                </p>
              </div>
              <div className="mt-auto relative h-48 overflow-hidden rounded-xl border border-secondary-200 shadow-md group-hover:scale-[1.02] transition-transform duration-500">
                <Image 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000" 
                  alt="AI Screening" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
            </div>
          </StaggerItem>

          {/* Card 4: Horizontal */}
          <StaggerItem className="md:col-span-2">
            <div className="h-full group relative rounded-[2rem] sm:rounded-3xl overflow-hidden bg-white border border-[#1FA1D9]/20 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:border-[#1FA1D9]/40 hover:shadow-md flex flex-col md:flex-row items-center gap-6 sm:gap-8 min-h-[350px]">
              <div className="relative z-10 flex-1 w-full text-center md:text-left">
                <h3 className="text-2xl sm:text-3xl font-bold text-primary-900 mb-3 sm:mb-4">Self-service Scheduling</h3>
                <p className="text-secondary-700 leading-relaxed text-base sm:text-lg mb-6">
                  Eliminate back-and-forth emails. Sync your calendar and let candidates choose a time.
                </p>
                <a href="#demo" className="inline-flex items-center gap-2 text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors">
                  See how it works <MoveRight className="w-4 h-4" />
                </a>
              </div>
              <div className="w-full md:flex-1 h-56 sm:h-64 relative flex justify-center md:justify-end group-hover:md:-translate-x-2 transition-transform duration-500">
                <div className="relative w-full md:max-w-[350px] h-full rounded-xl shadow-lg border border-secondary-200 overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=1000" 
                    alt="Calendar Sync" 
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              </div>
            </div>
          </StaggerItem>

        </ScrollStagger>
      </div>
    </section>
  );
}