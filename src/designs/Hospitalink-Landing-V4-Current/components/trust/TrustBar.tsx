"use client";

import { ScrollReveal } from "../shared/AnimationPrimitives";

const LOGOS = ["arktico", "EpicDev", "TEAMTALK", "ExDone", "SlabSpace"];

export function TrustBar() {
  return (
    <section className="bg-white py-10 border-b border-slate-100 ">
      <div className="max-w-[1200px] mx-auto px-5">
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:gap-x-16 lg:gap-x-20">
            {LOGOS.map((logo, index) => (
              <div
                key={index}
                className="text-slate-350 text-sm md:text-base lg:text-lg font-bold tracking-widest uppercase italic font-sans opacity-60 hover:opacity-90 hover:text-slate-600 transition-all cursor-default"
              >
                {logo}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
