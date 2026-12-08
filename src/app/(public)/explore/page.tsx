import type { Metadata } from "next";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { ExploreView } from "@/features/outfits/components/explore-view";
import { OutfitGridSkeleton } from "@/features/outfits/components/outfit-grid";

export const metadata: Metadata = {
  title: "Explore Outfits",
  description: "Search and filter curated outfits by category, style, occasion, and budget.",
};

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <PageContainer className="py-12">
          <OutfitGridSkeleton />
        </PageContainer>
      }
    >
      <ExploreView />
    </Suspense>
  );
}
