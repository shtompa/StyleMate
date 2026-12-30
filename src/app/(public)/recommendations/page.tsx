import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { RecommendationsView } from "@/features/recommendations/components/recommendations-view";

export const metadata: Metadata = buildPageMetadata({
  title: "Recommendations",
  description: "View personalised outfit recommendations ranked by your style profile.",
  path: "/recommendations",
});

export default function RecommendationsPage() {
  return <RecommendationsView />;
}
