import type { Metadata } from "next";
import { WishlistView } from "@/features/wishlist/components/wishlist-view";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "View your saved StyleMate outfits and individual pieces.",
};

export default function WishlistPage() {
  return <WishlistView />;
}
