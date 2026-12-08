import type { Metadata } from "next";
import { OutfitDetailsView } from "@/features/outfits/components/outfit-details-view";

export const metadata: Metadata = {
  title: "Outfit Details",
  description: "Explore complete outfit styling tips, product breakdown, and brand shopping links.",
};

export default async function OutfitDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <OutfitDetailsView slug={slug} />;
}
