"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export function ToplineBanner() {
  return (
    <div className="bg-[#151923] text-[#f1f2f4] text-[11px] sm:text-xs border-b border-slate-800 select-none py-2 px-3 sm:px-4">
      <div className="max-w-[1380px] mx-auto flex items-center justify-between sm:justify-center gap-2 text-center text-[10px] sm:text-xs">
        <div className="flex items-center gap-1.5 truncate">
          <Sparkles className="w-3 h-3 text-[#ffb782] shrink-0" />
          <span className="text-accent-500 font-bold shrink-0">India-First. Region-Ready.</span>
          <span className="hidden md:inline text-slate-300">
            Hospitality careers across South Asia and beyond.
          </span>
        </div>
        <a
          href="#markets"
          className="text-[#ffca9f] hover:text-white font-semibold underline underline-offset-4 inline-flex items-center gap-1 transition-colors shrink-0"
        >
          <span>Explore Markets</span>
          <ArrowRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
