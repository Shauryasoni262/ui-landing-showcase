"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { getDesignBySlug } from "@/designs/registry";

const DesignFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 text-sm font-medium">
    Loading UI design...
  </div>
);

const REACT_COMPONENTS: Record<string, ComponentType> = {
  v5: dynamic(
    () =>
      import("@/designs/YesToJoin-Landing-V5").then((mod) => mod.LandingPage),
    { loading: DesignFallback }
  ),
  v4: dynamic(
    () =>
      import("@/designs/Hospitalink-Landing-V4-Current").then(
        (mod) => mod.LandingPage
      ),
    { loading: DesignFallback }
  ),
  v3: dynamic(
    () =>
      import("@/designs/Hospitalink-Landing-V3").then((mod) => mod.LandingPage),
    { loading: DesignFallback }
  ),
};

export function DesignRenderer({ slug }: { slug: string }) {
  const design = getDesignBySlug(slug);
  if (!design) return null;

  if (design.kind === "html" && design.htmlPath) {
    return (
      <iframe
        src={design.htmlPath}
        title={design.name}
        className="w-full h-screen border-0 block bg-white"
      />
    );
  }

  const Component = REACT_COMPONENTS[design.slug];
  if (!Component) return null;

  return <Component />;
}
