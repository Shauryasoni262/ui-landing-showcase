"use client";

import { useState } from "react";
import Link from "next/link";
import { Layers, LayoutGrid, X } from "lucide-react";
import { DESIGNS } from "@/designs/registry";

export function DesignSwitcherBar({ activeSlug }: { activeSlug: string }) {
  const [collapsed, setCollapsed] = useState(false);

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        title="Show UI Switcher"
        className="fixed bottom-4 right-4 z-[9999] inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-900/90 text-white text-xs font-semibold shadow-lg backdrop-blur-md border border-white/15 hover:bg-slate-800 transition-all cursor-pointer"
      >
        <Layers className="w-3.5 h-3.5 text-orange-400" />
        <span>Switch UI</span>
      </button>
    );
  }

  return (
    <nav
      aria-label="UI Design Switcher"
      className="fixed bottom-4 right-4 z-[9999] flex items-center gap-1 p-1.5 rounded-full bg-slate-900/92 text-white shadow-2xl backdrop-blur-md border border-white/15 max-w-[95vw] overflow-x-auto"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap"
      >
        <LayoutGrid className="w-3.5 h-3.5 text-orange-400" />
        <span>All UIs</span>
      </Link>

      <span className="h-4 w-px bg-white/15 mx-0.5 shrink-0" />

      {DESIGNS.map((design) => {
        const isActive = design.slug === activeSlug;
        return (
          <Link
            key={design.slug}
            href={`/${design.slug}`}
            className={`px-2.5 py-1.5 rounded-full text-[11px] font-bold transition-all whitespace-nowrap ${
              isActive
                ? "bg-orange-500 text-white shadow-sm"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            {design.shortLabel}
          </Link>
        );
      })}

      <button
        type="button"
        onClick={() => setCollapsed(true)}
        aria-label="Minimize switcher"
        title="Minimize switcher"
        className="ml-0.5 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </nav>
  );
}
