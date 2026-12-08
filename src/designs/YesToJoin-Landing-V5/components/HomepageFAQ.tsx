"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Minus, HelpCircle, ArrowRight, Sparkles } from "lucide-react";
import { publicFaqsApi, PublicFaqItem, PublicCategoryItem } from "@/lib/api/public/faqs.api";
import { cn } from "@/lib/cn";

// Fallback FAQs in case the network or API is temporarily unavailable
const FALLBACK_FAQS: PublicFaqItem[] = [
  {
    id: 1,
    question: "What is YesToJoin?",
    answer: "YesToJoin is a next-generation hospitality job portal made with love in India for the world, connecting hospitality professionals with luxury hotels, resorts, fine dining restaurants, and tourism brands.",
    category: "General & Overview",
    category_slug: "general",
    target_audience: "all",
    display_order: 1,
    is_active: true,
    is_featured: true,
    views_count: 0,
    helpful_yes: 0,
    helpful_no: 0,
  },
  {
    id: 2,
    question: "Is candidate registration and job application free?",
    answer: "Yes! Job seekers enjoy 100% free registration, profile creation, and job application access with zero placement fees or hidden charges.",
    category: "Pricing & Plans",
    category_slug: "billing",
    target_audience: "all",
    display_order: 2,
    is_active: true,
    is_featured: true,
    views_count: 0,
    helpful_yes: 0,
    helpful_no: 0,
  },
  {
    id: 3,
    question: "Can employers post vacancies for free?",
    answer: "YesToJoin is currently highlighting free job posting for verified hospitality employers, allowing hotels and restaurants to connect directly with hospitality talent.",
    category: "Job Posting & Management",
    category_slug: "employers",
    target_audience: "employers",
    display_order: 3,
    is_active: true,
    is_featured: true,
    views_count: 0,
    helpful_yes: 0,
    helpful_no: 0,
  },
  {
    id: 4,
    question: "Which countries are part of the rollout plan?",
    answer: "India is our primary launch focus, followed by South Asia (Nepal, Bangladesh, Bhutan, Sri Lanka) and our next expansion wave into Southeast Asia (Thailand, Indonesia, Malaysia, Vietnam).",
    category: "General & Overview",
    category_slug: "general",
    target_audience: "all",
    display_order: 4,
    is_active: true,
    is_featured: true,
    views_count: 0,
    helpful_yes: 0,
    helpful_no: 0,
  },
];

export function HomepageFAQ() {
  const [faqs, setFaqs] = useState<PublicFaqItem[]>([]);
  const [categories, setCategories] = useState<PublicCategoryItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<number | null>(null);

  // Fetch dynamic FAQs from the database / Admin FAQ section
  useEffect(() => {
    let isMounted = true;

    async function loadFaqs() {
      try {
        setLoading(true);
        const res = await publicFaqsApi.getFaqs();
        if (isMounted) {
          if (res?.faqs && res.faqs.length > 0) {
            const activeFaqs = res.faqs.filter((f) => f.is_active);
            setFaqs(activeFaqs.length > 0 ? activeFaqs : FALLBACK_FAQS);
            setCategories(res.categories || []);
            // Set first FAQ opened by default
            if (activeFaqs.length > 0) {
              setOpenId(activeFaqs[0].id);
            }
          } else {
            setFaqs(FALLBACK_FAQS);
            setOpenId(FALLBACK_FAQS[0].id);
          }
        }
      } catch (err) {
        console.warn("Failed to load dynamic FAQs, using fallback:", err);
        if (isMounted) {
          setFaqs(FALLBACK_FAQS);
          setOpenId(FALLBACK_FAQS[0].id);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadFaqs();

    return () => {
      isMounted = false;
    };
  }, []);

  const toggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Filter FAQs by selected category
  const displayedFaqs = faqs.filter((f) => {
    if (selectedCategory === "all") return true;
    return f.category_slug === selectedCategory || f.category === selectedCategory;
  });

  // Limit landing page to only 6 FAQs
  const visibleFaqs = displayedFaqs.slice(0, 6);

  return (
    <section id="homepage-faq" className="py-10 sm:py-13 bg-white border-t border-slate-100">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-6 text-left">
          <div className="max-w-2xl">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-accent-500 block mb-1.5">
              Quick Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151923] tracking-tight leading-tight">
              Got Questions? <em className="text-accent-500 not-italic">We Got Answers!</em>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              Helpful answers directly from our hospitality knowledgebase for job seekers and hotel recruiters.
            </p>
          </div>

          <Link
            href="/faqs"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-500 hover:text-accent-700 shrink-0 self-start sm:self-auto transition-colors"
          >
            <span>View All FAQs ({faqs.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Category Tabs (if more than 1 category exists) */}
        {categories.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 scrollbar-none text-left w-full max-w-full">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer border",
                selectedCategory === "all"
                  ? "bg-[#f36c21] text-white border-[#f36c21] shadow-sm shadow-orange-500/25"
                  : "bg-white text-slate-600 border-slate-200 hover:border-orange-300 hover:text-slate-900"
              )}
            >
              All Topics ({faqs.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer border",
                  selectedCategory === cat.slug
                    ? "bg-[#f36c21] text-white border-[#f36c21] shadow-sm shadow-orange-500/25"
                    : "bg-white text-slate-600 border-slate-200 hover:border-orange-300 hover:text-slate-900"
                )}
              >
                {cat.name} {cat.count > 0 && `(${cat.count})`}
              </button>
            ))}
          </div>
        )}

        {/* Loading State Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 animate-pulse space-y-2 text-left"
              >
                <div className="h-4 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {/* Dynamic FAQ 2-Column Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={cn(
                    "border rounded-xl overflow-hidden transition-all text-left bg-white",
                    isOpen
                      ? "border-accent-300 shadow-2xs bg-[#fffdfa]"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggle(faq.id)}
                    className="w-full p-4 flex items-start justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="space-y-1 pr-2">
                      <div className="flex items-center gap-1.5 flex-wrap mb-1">
                        {faq.category && (
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-orange-50 text-[#c75212] border border-orange-200/80">
                            {faq.category}
                          </span>
                        )}
                        {Boolean(faq.is_featured) && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-300/80">
                            ★ Featured
                          </span>
                        )}
                      </div>
                      <h3 className="text-xs sm:text-[13px] font-bold text-[#202736] leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                    <span
                      className={cn(
                        "w-6 h-6 rounded-md border flex items-center justify-center shrink-0 text-xs font-bold transition-colors mt-0.5",
                        isOpen
                          ? "border-accent-500 bg-orange-50 text-accent-500"
                          : "border-slate-200 text-slate-400"
                      )}
                    >
                      {isOpen ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-0 text-xs text-slate-600 leading-relaxed font-normal border-t border-orange-100/60 mt-0.5 pt-2.5 animate-in fade-in duration-150">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* View All FAQs CTA Button */}
        {faqs.length > 6 && (
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-accent-500 hover:bg-accent-600 active:bg-accent-700 text-white text-xs font-bold transition-all shadow-sm shadow-accent-500/20 group cursor-pointer"
            >
              <span>View All FAQs ({faqs.length})</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <span className="text-xs text-slate-500 font-medium">
              Showing 6 of {faqs.length} questions. Explore our complete FAQ directory.
            </span>
          </div>
        )}

        {/* Bottom Help Banner */}
        <div className="mt-10 p-5 rounded-2xl border border-slate-200 bg-[#f8f9fa] flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-accent-500 flex items-center justify-center font-bold shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <strong className="text-xs sm:text-sm font-bold text-slate-900 block leading-tight">
                Can&apos;t find what you are looking for?
              </strong>
              <small className="text-[11px] text-slate-500 font-medium">
                Our support team and full knowledge base are always ready to assist.
              </small>
            </div>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <Link
              href="/faqs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:text-slate-900 hover:border-slate-400 text-xs font-bold shadow-2xs transition-all text-center"
            >
              <span>Explore Help Center</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact-us"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-accent-500 hover:bg-accent-600 active:bg-accent-700 text-white text-xs font-bold shadow-sm transition-all text-center"
            >
              <span>Contact Support</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
