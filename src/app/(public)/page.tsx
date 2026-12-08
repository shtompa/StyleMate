import { CategoryCards } from "@/features/discovery/components/category-cards";
import { EditorialMarquee } from "@/features/discovery/components/editorial-marquee";
import { HeroSection } from "@/features/discovery/components/hero-section";
import { OccasionGrid } from "@/features/discovery/components/occasion-grid";
import { StyleCollections } from "@/features/discovery/components/style-collections";
import { TrendingOutfits } from "@/features/discovery/components/trending-outfits";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EditorialMarquee />
      <TrendingOutfits />
      <OccasionGrid />
      <CategoryCards />
      <StyleCollections />
    </>
  );
}
