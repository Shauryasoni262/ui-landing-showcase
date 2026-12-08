"use client";

import { ScrollReveal } from "../shared/AnimationPrimitives";

interface GatewayCard {
  image: string;
  category: string;
  title: string;
}

const CARDS: GatewayCard[] = [
  {
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600",
    category: "Job Seekers",
    title: "Explore the Hottest Career Opportunities: Trending Hospitality Roles You Don't Want to Miss",
  },
  {
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600",
    category: "Career Insights",
    title: "How to Ace Your Next Executive Chef Interview: Culinary Expert Guide",
  },
  {
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600",
    category: "For Employers",
    title: "Staff Retention Strategies: Keeping Your Front Office and Kitchen Teams Engaged",
  },
];

export function Gateway() {
  return (
    <section className="bg-white py-24 flex flex-col items-center w-full overflow-hidden">
      
      {/* Header Container (Constrained width) */}
      <div className="max-w-[1100px] w-full px-5 flex flex-col items-center text-center mb-16">
        <ScrollReveal>
          <h2 className="text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] font-medium text-slate-900 tracking-tight leading-[1.15] mb-6">
            Your Gateway to Career <br className="hidden sm:block" /> Opportunities
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1} className="max-w-[600px]">
          <p className="text-slate-500 text-sm sm:text-base font-medium leading-relaxed">
            Embark on a journey to discover countless career opportunities <br className="hidden sm:block" /> with a platform designed with your ambitions.
          </p>
        </ScrollReveal>
      </div>

      {/* Constrained Cards Grid */}
      <div className="max-w-[1250px] w-full px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full">
          {CARDS.map((card, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <div className="relative aspect-[3/2.2] rounded-lg overflow-hidden shadow-sm group cursor-pointer border border-slate-200/50">
                {/* Image */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Dark Gradient Mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                
                {/* Card Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold mb-2.5 text-white/85 uppercase tracking-wider">
                    {card.category}
                  </span>
                  <h4 className="text-xs sm:text-sm md:text-[15px] font-semibold leading-snug select-text">
                    {card.title}
                  </h4>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
