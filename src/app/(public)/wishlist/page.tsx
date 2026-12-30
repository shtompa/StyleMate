import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { WishlistView } from "@/features/wishlist/components/wishlist-view";

export const metadata: Metadata = buildPageMetadata({
  title: "Wishlist",
  description: "View your saved StyleMate outfits and individual pieces.",
  path: "/wishlist",
});

export default function WishlistPage() {
  return <WishlistView />;
}
