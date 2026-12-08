import { DesignRenderer } from "@/components/showcase/DesignRenderer";
import { DesignSwitcherBar } from "@/components/showcase/DesignSwitcherBar";
import { ShowcaseGallery } from "@/components/showcase/ShowcaseGallery";
import { getDesignBySlug } from "@/designs/registry";

interface HomePageProps {
  searchParams: Promise<{ ui?: string; design?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const requested = params.ui || params.design;

  if (requested) {
    const design = getDesignBySlug(requested);
    if (design) {
      return (
        <>
          <DesignRenderer slug={design.slug} />
          <DesignSwitcherBar activeSlug={design.slug} />
        </>
      );
    }
  }

  return <ShowcaseGallery />;
}
