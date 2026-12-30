import type { Metadata } from "next";
import { MOCK_OUTFITS } from "@mocks/data/outfits";
import { buildPageMetadata } from "@/lib/metadata";
import { OutfitDetailsView } from "@/features/outfits/components/outfit-details-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const outfit = MOCK_OUTFITS.find((item) => item.slug === slug);

  if (!outfit) {
    return buildPageMetadata({
      title: "Outfit Details",
      description:
        "Explore complete outfit styling tips, product breakdown, and brand shopping links.",
      path: `/outfits/${slug}`,
    });
  }

  return buildPageMetadata({
    title: outfit.name,
    description: outfit.description,
    path: `/outfits/${outfit.slug}`,
    image: {
      url: outfit.image_url,
      alt: `${outfit.name} editorial lookbook preview`,
      width: 864,
      height: 1152,
    },
  });
}

export default async function OutfitDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <OutfitDetailsView slug={slug} />;
}
