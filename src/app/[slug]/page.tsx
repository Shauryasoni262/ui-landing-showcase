import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DesignRenderer } from "@/components/showcase/DesignRenderer";
import { DesignSwitcherBar } from "@/components/showcase/DesignSwitcherBar";
import { DESIGNS, getDesignBySlug } from "@/designs/registry";

interface DesignPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DESIGNS.map((design) => ({ slug: design.slug }));
}

export async function generateMetadata({
  params,
}: DesignPageProps): Promise<Metadata> {
  const { slug } = await params;
  const design = getDesignBySlug(slug);
  if (!design) {
    return { title: "UI Showcase" };
  }
  return {
    title: `${design.name} — UI Showcase`,
    description: design.description,
  };
}

export default async function DesignPage({ params }: DesignPageProps) {
  const { slug } = await params;
  const design = getDesignBySlug(slug);

  if (!design) {
    notFound();
  }

  return (
    <>
      <DesignRenderer slug={design.slug} />
      <DesignSwitcherBar activeSlug={design.slug} />
    </>
  );
}
