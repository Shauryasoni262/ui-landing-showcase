"use client";

import { Card, Badge } from "@/components/ui";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { KEY_FEATURES } from "../../data/landingData";

/**
 * Key Features section — 6-card grid showing platform capabilities.
 */
export function KeyFeatures() {
  const ref = useScrollAnimation();

  return (
    <section id="features" className="landing-section bg-background">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="landing-reveal text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">
            Platform Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Everything You Need for{" "}
            <span className="landing-text-gradient">Smarter Hiring</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful tools designed to make hospitality hiring efficient,
            transparent, and fair for everyone.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {KEY_FEATURES.map((feature, index) => (
            <div
              key={feature.id}
              className={`landing-reveal landing-delay-${index + 1}`}
            >
              <Card className="h-full hover:shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 group">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </span>
                    {feature.tag && (
                      <Badge
                        variant={
                          feature.tag === "New"
                            ? "success"
                            : feature.tag === "Secure"
                            ? "warning"
                            : "primary"
                        }
                        size="sm"
                      >
                        {feature.tag}
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
