"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "../shared/AnimationPrimitives";
import Image from "next/image";

export function CategoryShowcase() {
  const categories = [
    {
      title: "Luxury Hotels",
      desc: "Find front desk, concierge, and management professionals.",
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2000",
      colSpan: "md:col-span-2 lg:col-span-8",
      rowSpan: "lg:row-span-2",
      aspect: "aspect-[16/9] md:aspect-[21/9] lg:aspect-auto",
    },
    {
      title: "Fine Dining",
      desc: "Source executive chefs, sommeliers, and floor staff.",
      img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200",
      colSpan: "md:col-span-1 lg:col-span-4",
      rowSpan: "lg:row-span-1",
      aspect: "aspect-[4/3] md:aspect-square lg:aspect-auto",
    },
    {
      title: "Resorts & Spa",
      desc: "Hire recreation, wellness, and seasonal experts.",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200",
      colSpan: "md:col-span-1 lg:col-span-4",
      rowSpan: "lg:row-span-1",
      aspect: "aspect-[4/3] md:aspect-square lg:aspect-auto",
    }
  ];

  return (
    <section className="py-12 md:py-20 lg:py-24 bg-white relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
        
        <ScrollReveal className="mb-16 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h2 className="text-3xl xs:text-4xl lg:text-5xl font-bold text-secondary-900 mb-6 tracking-tight">
            Specialized for your <br className="hidden sm:block"/>
            <span className="text-primary-500">niche.</span>
          </h2>
          <p className="text-base sm:text-xl text-secondary-600 max-w-2xl mx-auto lg:mx-0">
            Hospitality isn't one-size-fits-all. Spodia categorizes talent so you find exactly who you need, exactly when you need them.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:h-[600px]">
          {categories.map((cat, idx) => (
            <ScrollReveal 
              key={cat.title}
              direction="up" 
              delay={idx * 0.15}
              className={`relative overflow-hidden rounded-[2rem] group cursor-pointer ${cat.colSpan} ${cat.rowSpan} ${cat.aspect}`}
            >
              {/* Image with zoom effect */}
              <div className="absolute inset-0 w-full h-full transition-transform duration-700 ease-[0.16,1,0.3,1] group-hover:scale-105">
                <Image
                  src={cat.img}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/90 via-secondary-900/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Text Content */}
              <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full">
                <div className="overflow-hidden">
                  <motion.h3 
                    className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 md:mb-3 translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]"
                  >
                    {cat.title}
                  </motion.h3>
                </div>
                <div className="overflow-hidden h-auto lg:h-0 lg:group-hover:h-auto transition-all duration-500 ease-[0.16,1,0.3,1]">
                  <p className="text-white/80 text-sm md:text-lg translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] delay-100 font-medium">
                    {cat.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
