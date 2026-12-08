"use client";

import { useState } from "react";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { Check, Sparkles, Building2, User } from "lucide-react";
import { Button } from "@/components/ui";
import { motion } from "framer-motion";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  buttonText: string;
  isPopular: boolean;
}

const EMPLOYER_PLANS: PricingPlan[] = [
  {
    name: "Basic Plan",
    price: "₹2,999",
    period: "Per month, billed monthly.",
    tagline: "For small teams looking to start hiring",
    features: [
      "10 Job Postings",
      "50 Resume Unlocks",
      "Candidate Messaging",
      "Basic Search Filters",
      "Standard Support"
    ],
    buttonText: "Get started with Basic",
    isPopular: false
  },
  {
    name: "Professional Plan",
    price: "₹9,999",
    period: "Per month, billed monthly.",
    tagline: "Perfect for active recruitment programs",
    features: [
      "Unlimited Job Postings",
      "200 Resume Unlocks",
      "Featured Jobs (5)",
      "Urgent Hiring Badge",
      "Job Boost",
      "Advanced Filters",
      "Analytics Dashboard",
      "Candidate Messaging"
    ],
    buttonText: "Get started with Pro",
    isPopular: true
  },
  {
    name: "Enterprise Plan",
    price: "₹24,999",
    period: "Per month, billed monthly.",
    tagline: "Tailored for large recruitment needs",
    features: [
      "Unlimited Job Postings",
      "Unlimited Resume Unlocks",
      "Unlimited Featured Jobs",
      "Urgent Hiring Badge & Job Boost",
      "Advanced Filters & Analytics",
      "Candidate Messaging",
      "Dedicated Account Manager",
      "Priority Support 24/7",
      "Bulk Actions"
    ],
    buttonText: "Contact Sales",
    isPopular: false
  }
];

const JOB_SEEKER_PLANS: PricingPlan[] = [
  {
    name: "Free Plan",
    price: "₹0",
    period: "Free forever.",
    tagline: "Explore opportunities and start your journey",
    features: [
      "10 Job Applications / Month",
      "Standard Profile Listing",
      "Basic Search Presence",
      "Standard Support"
    ],
    buttonText: "Get Started for Free",
    isPopular: false
  },
  {
    name: "Pro Plan",
    price: "₹499",
    period: "Per month, billed monthly.",
    tagline: "Stand out to recruiters and apply unlimitedly",
    features: [
      "Unlimited Job Applications",
      "Featured Candidate Badge",
      "Higher Ranking in Search Results",
      "Priority Support",
      "WhatsApp Job Alerts"
    ],
    buttonText: "Upgrade to Pro",
    isPopular: true
  },
  {
    name: "Premium Plan",
    price: "₹999",
    period: "Per month, billed monthly.",
    tagline: "Ultimate search dominance and insider details",
    features: [
      "Unlimited Job Applications",
      "Top-Tier Search Ranking",
      "Advanced Skill Comparison Insights",
      "Early Access to Hot Job Openings",
      "Direct Recruiter Messaging",
      "Dedicated Career Advisor"
    ],
    buttonText: "Go Premium",
    isPopular: false
  }
];

export function PricingSection() {
  const [activeTab, setActiveTab] = useState<"employer" | "employee">("employer");

  return (
    <section id="pricing" className="bg-white py-24 flex flex-col items-center w-full overflow-hidden border-b border-slate-100/50">
      
      {/* Header Container */}
      <div className="max-w-[1100px] w-full px-5 flex flex-col items-center text-center mb-10">
        <ScrollReveal>
          <span className="inline-block border border-slate-300 text-slate-700 bg-transparent text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            Pricing Package
          </span>
        </ScrollReveal>
        
        <ScrollReveal delay={0.1}>
          <h2 className="text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] font-medium text-slate-900 tracking-tight leading-[1.15] mb-6">
            Plans and Pricing
          </h2>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2} className="max-w-[600px]">
          <p className="text-slate-500 text-sm sm:text-base font-semibold leading-relaxed">
            Choose the right plan to accelerate your hospitality hiring, or start applying today.
          </p>
        </ScrollReveal>
      </div>

      {/* Tab Switcher */}
      <ScrollReveal delay={0.3} className="mb-14">
        <div className="bg-slate-100 p-1.5 rounded-none flex items-center gap-1">
          <button
            onClick={() => setActiveTab("employer")}
            className={`flex items-center gap-2 px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
              activeTab === "employer"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            Employer Plans
          </button>
          <button
            onClick={() => setActiveTab("employee")}
            className={`flex items-center gap-2 px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
              activeTab === "employee"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Job Seekers
          </button>
        </div>
      </ScrollReveal>

      {/* Content Section */}
      <div className="max-w-[1250px] w-full px-5">
        {activeTab === "employer" ? (
          /* Employer Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full items-stretch">
            {EMPLOYER_PLANS.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: -40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{
                  duration: 0.7,
                  ease: easeOutExpo,
                  delay: index * 0.15
                }}
                className="h-full"
              >
                <div 
                  className={`flex flex-col h-full rounded-lg border p-8 transition-all duration-300 relative ${
                    plan.isPopular 
                      ? "bg-gradient-to-br from-accent-500 to-accent-600 border-accent-500 text-white shadow-lg hover:shadow-xl hover:-translate-y-1" 
                      : "bg-white border-slate-200/80 text-slate-800 shadow-sm hover:shadow-md hover:-translate-y-1"
                  }`}
                >
                  {/* Plan Header */}
                  <div className="mb-6">
                    <span className={`text-sm font-bold block mb-2 ${plan.isPopular ? "text-white/90" : "text-slate-800"}`}>
                      {plan.name}
                    </span>
                    <div className="flex items-baseline gap-1 mt-3">
                      <span className="text-[2rem] sm:text-[2.25rem] xl:text-[2.75rem] font-semibold tracking-tight leading-none">
                        {plan.price}
                      </span>
                    </div>
                    <span className={`text-[10px] font-semibold mt-2.5 block ${plan.isPopular ? "text-white/80" : "text-slate-400"}`}>
                      {plan.period}
                    </span>
                  </div>

                  <div className={`border-t my-6 ${plan.isPopular ? "border-white/10" : "border-slate-100"}`} />

                  {/* Tagline */}
                  <span className={`text-[11px] font-semibold tracking-wide block mb-5 ${plan.isPopular ? "text-white/90" : "text-slate-550"}`}>
                    {plan.tagline}
                  </span>

                  {/* Features List */}
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-xs font-semibold leading-tight">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.isPopular ? "bg-white/20 text-white" : "bg-orange-50 border border-orange-100 text-accent-500"
                        }`}>
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className={plan.isPopular ? "text-white/90" : "text-slate-600"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Button */}
                  <Button
                    className={`w-full font-bold text-xs h-10 transition-all rounded-none border-none cursor-pointer ${
                      plan.isPopular
                        ? "bg-white text-accent-600 hover:bg-slate-50"
                        : "bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 shadow-sm"
                    }`}
                    onClick={() => window.location.href = "/employer/register"}
                  >
                    {plan.buttonText}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Job Seeker Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full items-stretch">
            {JOB_SEEKER_PLANS.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: -40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{
                  duration: 0.7,
                  ease: easeOutExpo,
                  delay: index * 0.15
                }}
                className="h-full"
              >
                <div 
                  className={`flex flex-col h-full rounded-lg border p-8 transition-all duration-300 relative ${
                    plan.isPopular 
                      ? "bg-gradient-to-br from-accent-500 to-accent-600 border-accent-500 text-white shadow-lg hover:shadow-xl hover:-translate-y-1" 
                      : "bg-white border-slate-200/80 text-slate-800 shadow-sm hover:shadow-md hover:-translate-y-1"
                  }`}
                >
                  {/* Plan Header */}
                  <div className="mb-6">
                    <span className={`text-sm font-bold block mb-2 ${plan.isPopular ? "text-white/90" : "text-slate-800"}`}>
                      {plan.name}
                    </span>
                    <div className="flex items-baseline gap-1 mt-3">
                      <span className="text-[2rem] sm:text-[2.25rem] xl:text-[2.75rem] font-semibold tracking-tight leading-none">
                        {plan.price}
                      </span>
                    </div>
                    <span className={`text-[10px] font-semibold mt-2.5 block ${plan.isPopular ? "text-white/80" : "text-slate-400"}`}>
                      {plan.period}
                    </span>
                  </div>

                  <div className={`border-t my-6 ${plan.isPopular ? "border-white/10" : "border-slate-100"}`} />

                  {/* Tagline */}
                  <span className={`text-[11px] font-semibold tracking-wide block mb-5 ${plan.isPopular ? "text-white/90" : "text-slate-550"}`}>
                    {plan.tagline}
                  </span>

                  {/* Features List */}
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-xs font-semibold leading-tight">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.isPopular ? "bg-white/20 text-white" : "bg-orange-50 border border-orange-100 text-accent-500"
                        }`}>
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className={plan.isPopular ? "text-white/90" : "text-slate-600"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Button */}
                  <Button
                    className={`w-full font-bold text-xs h-10 transition-all rounded-none border-none cursor-pointer ${
                      plan.isPopular
                        ? "bg-white text-accent-600 hover:bg-slate-50"
                        : "bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 shadow-sm"
                    }`}
                    onClick={() => window.location.href = "/employee/register"}
                  >
                    {plan.buttonText}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
      
    </section>
  );
}
