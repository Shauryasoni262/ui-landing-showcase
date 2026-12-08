export interface ShowcaseDesign {
  /** Short URL segment used in /<slug> and ?ui=<slug> */
  slug: string;
  /** Display name shown in the gallery and floating switcher */
  name: string;
  /** Short label shown in the floating switcher pill */
  shortLabel: string;
  /** Version or type badge */
  badge: string;
  /** Concise summary for recruiters */
  description: string;
  /** Tech highlights */
  tags: string[];
  /** Accent swatch for gallery cards */
  accentColor: string;
  /** "react" renders a Next.js component; "html" renders a static HTML file in /public */
  kind: "react" | "html";
  /** For kind === "html", path under /public (e.g. "/raw.html") */
  htmlPath?: string;
}

/**
 * Central Design Registry.
 * To add a new UI design:
 * 1. Drop your React feature folder in src/designs/<FolderName>/ (exporting LandingPage)
 *    OR drop a standalone HTML file in public/<name>.html.
 * 2. Add one entry to DESIGNS below (and one import mapping in DesignRenderer.tsx for React UIs).
 */
export const DESIGNS: ShowcaseDesign[] = [
  {
    slug: "v5",
    name: "YesToJoin — NextGen Hospitality",
    shortLabel: "V5",
    badge: "Latest · React / Next.js",
    description:
      "Full-featured hospitality job portal landing UI with interactive role/region search, market roadmap, career areas, community voices, and dynamic FAQ.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Interactive Search"],
    accentColor: "#f36c21",
    kind: "react",
  },
  {
    slug: "v4",
    name: "Hospitalink — V4 Redesign",
    shortLabel: "V4",
    badge: "V4 · React / Next.js",
    description:
      "Editorial hospitality hiring landing page featuring live job previews, talent pool showcase, pricing tiers, testimonials, and scroll-reveal animations.",
    tags: ["Next.js", "Tailwind CSS", "Scroll Animations", "Job Cards"],
    accentColor: "#2EA3D3",
    kind: "react",
  },
  {
    slug: "v3",
    name: "Spodia / Hospitalink — V1–V3 Suite",
    shortLabel: "V3",
    badge: "Multi-Version · Toggle Inside",
    description:
      "Three complete landing architectures (Standard V1, Editorial V2, Playful Serif V3) with a built-in navbar toggle to switch variants live.",
    tags: ["3 Designs in 1", "Editorial", "Sourcing Suite", "Ticker"],
    accentColor: "#0f172a",
    kind: "react",
  },
  {
    slug: "raw",
    name: "YesToJoin — Static HTML Prototype",
    shortLabel: "Raw HTML",
    badge: "Static HTML / CSS",
    description:
      "Zero-framework single-file HTML/CSS client concept prototype featuring custom typography, search spotlight, and responsive layout.",
    tags: ["Vanilla HTML", "Custom CSS", "Zero Dependencies"],
    accentColor: "#216e55",
    kind: "html",
    htmlPath: "/raw.html",
  },
];

export function getDesignBySlug(slug: string): ShowcaseDesign | undefined {
  const normalized = slug.trim().toLowerCase();
  return DESIGNS.find((d) => d.slug.toLowerCase() === normalized);
}
