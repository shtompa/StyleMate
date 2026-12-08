import { PageContainer } from "@/components/layout/page-container";
import { OutfitGridSkeleton } from "@/features/outfits/components/outfit-grid";

export default function GlobalLoading() {
  return (
    <PageContainer className="py-12">
      <OutfitGridSkeleton />
    </PageContainer>
  );
}
