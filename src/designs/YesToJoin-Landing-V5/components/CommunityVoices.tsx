"use client";

import React from "react";
import { UserCheck, Building2, Heart } from "lucide-react";

export function CommunityVoices() {
  return (
    <section id="community-voices" className="py-10 sm:py-13 bg-white border-b border-slate-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-5 sm:mb-6 text-left">
          <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-accent-500 block mb-1.5">
            The Community Matters
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#151923] tracking-tight leading-tight">
            What do people say about us?{" "}
            <em className="text-accent-500 not-italic">Let&apos;s listen.</em>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
            YesToJoin is at the start of its journey. We want the experience to improve through the needs and
            feedback of the hospitality community.
          </p>
        </div>

        {/* Notice Box */}
        <div className="p-3.5 sm:p-4 rounded-xl border border-[#efd5c2] bg-[#fff8f2] text-xs text-[#596575] leading-relaxed mb-5 text-left">
          We won&apos;t invent artificial reviews or attribute quotes to individuals who haven&apos;t provided them. As
          genuine feedback is collected, this section will feature verified experiences from hospitality job
          seekers and hotel employers across India.
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5">
          {/* Card 1 */}
          <article className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white shadow-2xs text-left flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-full bg-orange-50 text-accent-500 flex items-center justify-center font-bold mb-3 shadow-2xs">
                <UserCheck className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#151923] mb-1.5 leading-snug">
                For Job Seekers
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal mb-4">
                We’re listening for what makes finding hospitality work clearer, more relevant and easier to
                navigate across India and Southeast Asia.
              </p>
            </div>
            <span className="self-start px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-extrabold uppercase tracking-wider">
              Candidate Stories · Coming Soon
            </span>
          </article>

          {/* Card 2 */}
          <article className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white shadow-2xs text-left flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-full bg-orange-50 text-accent-500 flex items-center justify-center font-bold mb-3 shadow-2xs">
                <Building2 className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#151923] mb-1.5 leading-snug">
                For Employers
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal mb-4">
                We want to understand what helps luxury hospitality teams share vacancies, screen candidates,
                and connect with qualified talent quickly.
              </p>
            </div>
            <span className="self-start px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-extrabold uppercase tracking-wider">
              Employer Feedback · Coming Soon
            </span>
          </article>

          {/* Card 3 */}
          <article className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white shadow-2xs text-left flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-full bg-orange-50 text-accent-500 flex items-center justify-center font-bold mb-3 shadow-2xs">
                <Heart className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#151923] mb-1.5 leading-snug">
                For the Hospitality Community
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal mb-4">
                Real experiences will help shape a platform that serves the people and businesses behind great
                guest experiences with transparency.
              </p>
            </div>
            <span className="self-start px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold uppercase tracking-wider">
              Built with feedback
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}

