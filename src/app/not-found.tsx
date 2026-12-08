import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { DESIGNS } from "@/designs/registry";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-7 shadow-sm text-center space-y-5">
        <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mx-auto">
          <Layers className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight">
            UI Showcase Demo Route
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            This repository hosts standalone frontend landing page designs. Inner
            portal pages (such as job search, login, or blogs) are part of the
            full application and are not included in this UI archive.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {DESIGNS.map((design) => (
            <Link
              key={design.slug}
              href={`/${design.slug}`}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-orange-500 hover:text-white text-xs font-semibold text-slate-700 transition-colors"
            >
              {design.shortLabel}
            </Link>
          ))}
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All UI Designs</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
