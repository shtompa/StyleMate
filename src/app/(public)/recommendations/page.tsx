import type { Metadata } from "next";
import { RecommendationsView } from "@/features/recommendations/components/recommendations-view";

export const metadata: Metadata = {
  title: "Recommendations",
  description: "View personalised outfit recommendations ranked by your style profile.",
};

export default function RecommendationsPage() {
  return <RecommendationsView />;
}
