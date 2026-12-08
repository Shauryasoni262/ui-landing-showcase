"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FileText, HelpCircle, TrendingUp, BookOpen, ArrowRight } from "lucide-react";
import { masterDataApi } from "@/lib/api/public/master.api";

interface GuideCard {
  icon: typeof FileText;
  badge: string;
  title: string;
  desc: string;
  slug: string;
  linkText: string;
}

const FALLBACK_GUIDES: GuideCard[] = [
  {
    icon: FileText,
    badge: "Career Essentials",
    title: "Build a Hospitality CV That Gets Noticed",
    desc: "Showcase your guest-service certifications, culinary skills, and operational achievements clearly.",
    slug: "how-to-build-hospitality-resume-5-star-hotels",
    linkText: "Read the Guide",
  },
  {
    icon: HelpCircle,
    badge: "Interview Preparation",
    title: "Prepare for Hospitality Interviews With Confidence",
    desc: "Practise real scenario examples demonstrating teamwork, guest problem resolution, and service mindset.",
    slug: "how-to-ace-5-star-hotel-interviews",
    linkText: "Prepare for Interviews",
  },
  {
    icon: TrendingUp,
    badge: "Career Growth",
    title: "Explore Career Paths Across Departments",
    desc: "Understand how roles connect across rooms division, F&B service, revenue, and general hotel management.",
    slug: "culinary-career-progression-commis-to-executive-chef",
    linkText: "Explore Career Paths",
  },
];

export function CareerGuideResources() {
  const [guides, setGuides] = useState<GuideCard[]>(FALLBACK_GUIDES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function loadBlogs() {
      try {
        const blogs = await masterDataApi.getBlogs(3);
        if (mounted && Array.isArray(blogs) && blogs.length > 0) {
          const mapped: GuideCard[] = blogs.map((b: any, i: number) => {
            const icons = [FileText, HelpCircle, TrendingUp, BookOpen];
            return {
              icon: icons[i % icons.length],
              badge: b.category || "Industry Insights",
              title: b.title,
              desc: b.excerpt || "Curated insights, standard operating procedures, and career guidance from industry veterans.",
              slug: b.slug,
              linkText: "Read Article",
            };
          });
          setGuides(mapped);
        }
      } catch (err) {
        console.warn("Could not fetch CMS blogs for landing page, using fallbacks:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadBlogs();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="career-guide" className="py-10 sm:py-13 bg-[#f8f9fa] border-b border-slate-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8 text-left">
          <div className="max-w-2xl">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-accent-600 block mb-1.5">
              The YesToJoin Career Guide
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151923] tracking-tight leading-tight">
              Helpful Guidance for Every Career Stage.
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              Curated articles, expert interview tips, and professional resources directly from our editorial team.
            </p>
          </div>
          <Link
            href="/blogs"
            className="text-xs font-bold text-accent-600 hover:text-accent-700 inline-flex items-center gap-1 shrink-0 self-start sm:self-auto transition-colors"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3 Guide Resource Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5">
          {guides.map((g, idx) => {
            const Icon = g.icon;
            return (
              <article
                key={idx}
                className="group p-4 sm:p-5 rounded-xl border border-slate-200 bg-gradient-to-b from-white to-[#fffaf6] shadow-2xs hover:shadow-lg hover:border-accent-300 transition-all duration-300 hover:-translate-y-0.5 text-left flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-accent-50 text-accent-600 flex items-center justify-center font-bold mb-3 shadow-2xs">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <small className="text-[10px] uppercase tracking-wider font-extrabold text-accent-600 block mb-1">
                    {g.badge}
                  </small>
                  <h3 className="text-sm sm:text-base font-bold text-[#151923] mb-1.5 leading-snug group-hover:text-accent-600 transition-colors line-clamp-2">
                    {g.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal mb-4 line-clamp-3">
                    {g.desc}
                  </p>
                </div>
                <Link
                  href={`/blogs/${g.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-accent-600 hover:text-accent-700 group-hover:translate-x-0.5 transition-all self-start"
                >
                  <span>{g.linkText}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
