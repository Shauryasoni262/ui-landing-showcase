"use client";

import { motion } from "framer-motion";
import { PLATFORM_STATS } from "../../data/landingData";
import { ScrollReveal, ScrollStagger, StaggerItem, CountUp, GlowCard } from "../shared/AnimationPrimitives";
import { LucideIcon } from "../shared/LucideIcon";

/**
 * Platform Stats — Floating metric cards with a light mesh gradient
 * background, number counting animations, and brand-colored glows.
 */
export function PlatformStats() {
  return (
    <section id="stats" className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-white">
      {/* Mesh gradient background (Light Blue & Orange blurs) */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-primary-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-accent-500/5 blur-[100px] pointer-events-none" />
      <motion.div
        className="absolute top-1/2 left-1/3 w-[300px] h-[300px] rounded-full bg-primary-300/10 blur-[120px] pointer-events-none"
        animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <motion.span
            className="inline-block px-5 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-600 text-sm font-bold tracking-wide mb-6 backdrop-blur-sm shadow-sm"
            whileHover={{ scale: 1.03, backgroundColor: "var(--color-primary-100)" }}
          >
            Platform Scale
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-secondary-900 tracking-tight">
            Hospitalink by the Numbers
          </h2>
          <p className="mt-4 text-lg text-secondary-600 font-medium max-w-xl mx-auto">
            Real impact for hospitality professionals and employers
          </p>
        </ScrollReveal>

        <ScrollStagger staggerDelay={0.12} className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {PLATFORM_STATS.map((stat, i) => (
            <StaggerItem key={stat.id}>
              <GlowCard glowColor={i % 2 === 0 ? "rgba(46, 163, 211, 0.15)" : "rgba(242, 140, 40, 0.15)"}>
                <motion.div
                  className="text-center p-6 lg:p-8 rounded-2xl bg-white backdrop-blur-sm border border-secondary-200 cursor-default h-full flex flex-col justify-center shadow-sm"
                  whileHover={{
                    backgroundColor: "rgba(255,255,255,1)",
                    borderColor: i % 2 === 0 ? "rgba(46, 163, 211, 0.3)" : "rgba(242, 140, 40, 0.3)",
                    y: -4,
                    boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <motion.div
                    className="flex justify-center mb-4"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    <LucideIcon name={stat.icon} className={`w-8 h-8 lg:w-10 lg:h-10 ${i % 2 === 0 ? 'text-primary-500' : 'text-[#F28C28]'}`} />
                  </motion.div>
                  <div className={`text-3xl sm:text-4xl lg:text-5xl font-black mb-2 ${i % 2 === 0 ? 'text-primary-600' : 'text-accent-500'}`}>
                    <CountUp
                      value={stat.value}
                      suffix={stat.suffix}
                      formatter={(v) => {
                        if (v >= 1000000) return `${(v / 1000000).toFixed(v % 1000000 === 0 ? 0 : 1)}M`;
                        if (v >= 1000) return `${Math.round(v / 1000)}K`;
                        return Math.round(v).toString();
                      }}
                    />
                  </div>
                  <div className="text-sm text-secondary-600 font-semibold">
                    {stat.label}
                  </div>
                </motion.div>
              </GlowCard>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
