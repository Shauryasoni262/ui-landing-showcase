"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import { HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import { publicFaqsApi } from "@/lib/api/public/faqs.api";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface FAQItem {
  id?: number;
  q: string;
  a: string;
}

const FALLBACK_FAQS: FAQItem[] = [
  {
    id: 1,
    q: "What is Hospitalink?",
    a: "Hospitalink is a smart hiring platform that connects entrepreneurs with qualified job seekers quickly and efficiently.",
  },
  {
    id: 2,
    q: "What types of businesses can use Hospitalink?",
    a: "Hospitalink is ideal for startups, SMEs, and even growing enterprises across all industries.",
  },
  {
    id: 3,
    q: "Is Hospitalink free to use?",
    a: "Yes! We offer a free Starter plan for small businesses. Paid plans are available for more features and flexibility.",
  },
  {
    id: 4,
    q: "Do you screen or vet the candidates?",
    a: "We provide filters and smart matching tools, but screening is handled by employers directly.",
  },
  {
    id: 5,
    q: "How do I post a job?",
    a: "Simply create an account, click 'Post a Job,' and fill in your hiring details. It only takes a few minutes.",
  },
  {
    id: 6,
    q: "How long will my job post be visible?",
    a: "It depends on your plan. 7 days for Free users, up to 30 days or unlimited visibility for paid plans.",
  },
  {
    id: 7,
    q: "How are candidates matched to my job post?",
    a: "Our system uses smart matching algorithms and filters to recommend the most relevant candidates for your role.",
  },
  {
    id: 8,
    q: "Can I edit or remove a job post?",
    a: "Sure thing! You can totally edit or delete your job listings whenever you want right from your dashboard.",
  },
  {
    id: 9,
    q: "Can I contact applicants directly?",
    a: "Yes. Once candidates apply, you can chat with them directly through your dashboard.",
  },
  {
    id: 10,
    q: "Is support available if I need help?",
    a: "Absolutely. Free users can access email support, and paid users get priority or dedicated support.",
  },
];

export function FAQSection() {
  const [faqs, setFaqs] = useState<FAQItem[]>(FALLBACK_FAQS);

  useEffect(() => {
    let isMounted = true;
    async function fetchDynamicFaqs() {
      try {
        const res = await publicFaqsApi.getFaqs();
        if (isMounted && res && res.faqs && res.faqs.length > 0) {
          // Take at most 10 active FAQs for the landing page
          const dynamicItems: FAQItem[] = res.faqs
            .filter((f) => f.is_active)
            .slice(0, 10)
            .map((f) => ({
              id: f.id,
              q: f.question,
              a: f.answer,
            }));
          if (dynamicItems.length > 0) {
            setFaqs(dynamicItems);
          }
        }
      } catch (err) {
        console.warn("Using fallback landing FAQs:", err);
      }
    }
    fetchDynamicFaqs();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <section id="faq" className="bg-[#EEF2FF] pt-24 pb-16 overflow-hidden flex flex-col items-center w-full">
        <div className="max-w-[1100px] w-full px-5 flex flex-col items-center">
          
          {/* Eyebrow Pill */}
          <ScrollReveal>
            <span className="inline-block bg-white border border-slate-200 text-slate-500 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              FAQ&apos;s
            </span>
          </ScrollReveal>

          {/* Title */}
          <ScrollReveal>
            <h2 className="text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] font-medium text-slate-900 tracking-tight leading-[1.15] max-w-[800px] mb-20 text-center select-text">
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 0.45, ease: easeOutExpo, delay: 0.02 }}
                className="bg-accent-500 text-white px-4 py-1.5 rounded-none inline-block mr-2 mb-2 sm:mb-0 shadow-sm align-middle"
              >
                {"Got Questions?".split(" ").map((word, wordIndex, arr) => {
                  const prevWordsLength = arr.slice(0, wordIndex).reduce((acc, w) => acc + w.length, 0);
                  return (
                    <span key={wordIndex} className="inline-block whitespace-nowrap">
                      {word.split("").map((char, charIndex) => {
                        const charOffset = prevWordsLength + charIndex;
                        return (
                          <motion.span
                            key={charIndex}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.02 + charOffset * 0.01, duration: 0.06 }}
                            className="inline-block"
                          >
                            {char}
                          </motion.span>
                        );
                      })}
                      {wordIndex < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
                    </span>
                  );
                })}
              </motion.span>{" "}
              We Got Answers!
            </h2>
          </ScrollReveal>

          {/* FAQ Grid (Maximum 10, exact design as current, without category subtext) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 w-full mb-16">
            {faqs.slice(0, 10).map((item, index) => (
              <ScrollReveal key={item.id ?? index} delay={index * 0.04} className="flex gap-4">
                <div className="w-10 h-10 rounded-md bg-orange-50 border border-orange-100 flex items-center justify-center text-accent-500 shrink-0 shadow-xs mt-0.5">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 mb-2 select-text">{item.q}</h4>
                  <p className="text-slate-550 text-xs font-semibold leading-relaxed select-text">{item.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Dynamic bottom contact text */}
          <ScrollReveal className="text-center text-xs font-semibold text-slate-500">
            Looking for more answers? Explore our{" "}
            <Link href="/faqs" className="text-accent-500 hover:underline font-bold cursor-pointer">
              Full FAQs Center
            </Link>
            {" "}or{" "}
            <Link href="/contact-us" className="text-accent-500 hover:underline font-bold cursor-pointer">
              contact our support desk.
            </Link>
          </ScrollReveal>

        </div>
      </section>
    </>
  );
}
