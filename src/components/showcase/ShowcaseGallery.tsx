import Link from "next/link";
import { ArrowUpRight, Layers, Sparkles, ExternalLink } from "lucide-react";
import { DESIGNS } from "@/designs/registry";

export function ShowcaseGallery() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
              <Layers className="w-4 h-4 text-orange-400" />
            </div>
            <div>
              <span className="font-bold text-sm sm:text-base tracking-tight block leading-tight">
                Frontend UI Showcase
              </span>
              <span className="text-[11px] text-slate-500 block leading-tight">
                Landing Pages &amp; Design Concepts
              </span>
            </div>
          </div>

          <Link
            href="/v5"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shadow-xs"
          >
            <span>Open Latest (V5)</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Hero Banner */}
        <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />
          <div className="relative max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-orange-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Single-URL UI Design Archive</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              Interactive Frontend Landing Pages
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Browse every landing page design below or jump directly using the short URL path (e.g.{" "}
              <code className="px-1.5 py-0.5 rounded bg-white/10 text-orange-200 text-xs font-mono">
                /v5
              </code>
              ,{" "}
              <code className="px-1.5 py-0.5 rounded bg-white/10 text-orange-200 text-xs font-mono">
                /v4
              </code>
              ,{" "}
              <code className="px-1.5 py-0.5 rounded bg-white/10 text-orange-200 text-xs font-mono">
                /v3
              </code>
              ,{" "}
              <code className="px-1.5 py-0.5 rounded bg-white/10 text-orange-200 text-xs font-mono">
                /raw
              </code>
              ). Every live view also includes a quick bottom-right switcher.
            </p>
          </div>
        </section>

        {/* Designs Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DESIGNS.map((design) => (
            <article
              key={design.slug}
              className="group rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs hover:shadow-lg hover:border-slate-300 transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: design.accentColor }}
                    />
                    {design.badge}
                  </span>
                  <code className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-mono font-semibold text-slate-700">
                    /{design.slug}
                  </code>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {design.name}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                    {design.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {design.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <Link
                  href={`/${design.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-orange-600 transition-colors"
                >
                  <span>Open Live UI</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                {design.kind === "html" && design.htmlPath ? (
                  <a
                    href={design.htmlPath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    <span>Standalone HTML</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <Link
                    href={`/?ui=${design.slug}`}
                    className="text-xs font-medium text-slate-400 hover:text-slate-700 transition-colors font-mono"
                  >
                    ?ui={design.slug}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
