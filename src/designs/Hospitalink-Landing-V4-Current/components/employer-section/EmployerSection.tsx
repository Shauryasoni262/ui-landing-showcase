"use client";

import { Button, Card } from "@/components/ui";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { EMPLOYER_BENEFITS } from "../../data/landingData";

/**
 * "For Employers" section — employer benefits + CTA.
 */
export function EmployerSection() {
  const ref = useScrollAnimation();

  return (
    <section id="employers" className="landing-section bg-background">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Benefit Cards (reversed order on desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 order-2 lg:order-1">
            {EMPLOYER_BENEFITS.map((benefit, index) => (
              <div
                key={benefit.id}
                className={`landing-reveal landing-delay-${index + 1}`}
              >
                <Card className="h-full hover:shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-primary-200">
                  <div className="flex flex-col gap-3">
                    <span className="text-3xl">{benefit.icon}</span>
                    <h3 className="text-sm font-semibold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {/* Right — Content */}
          <div className="landing-reveal-right order-1 lg:order-2">
            <span className="inline-block text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">
              For Employers
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Hire Top Hospitality{" "}
              <span className="landing-text-gradient">Talent Faster</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-lg">
              Stop struggling with generic job boards. Hospitalink is built
              exclusively for hospitality — find verified professionals with
              industry-specific skills, experience, and certifications.
            </p>

            <div className="mt-8">
              <Button size="lg" variant="primary" className="text-base px-8">
                👉 Start Hiring
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
