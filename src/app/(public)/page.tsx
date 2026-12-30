import type { Metadata } from "next";
import { buildPageMetadata, SITE_DESCRIPTION } from "@/lib/metadata";
import { AnatomyScrollChapter } from "@/features/discovery/components/anatomy-scroll-chapter";
import { CategoryCards } from "@/features/discovery/components/category-cards";
import { HeroSection } from "@/features/discovery/components/hero-section";
import { OccasionGrid } from "@/features/discovery/components/occasion-grid";
import { StyleMorphChapter } from "@/features/discovery/components/style-morph-chapter";
import { StyleQuizTeaser } from "@/features/discovery/components/style-quiz-teaser";
import { TrendingOutfits } from "@/features/discovery/components/trending-outfits";

export const metadata: Metadata = buildPageMetadata({
  title: "Curated Outfit Discovery & Personal Styling",
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OccasionGrid />
      <AnatomyScrollChapter />
      <TrendingOutfits />
      <StyleMorphChapter />
      <CategoryCards />
      <StyleQuizTeaser />
    </>
  );
}
