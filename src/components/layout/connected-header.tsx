"use client";

import { Header } from "@/components/layout/header";
import { useAuth } from "@/features/authentication/hooks/use-auth";
import { useWishlist } from "@/features/wishlist/hooks/use-wishlist";

export function ConnectedHeader() {
  const { items } = useWishlist();
  const { isAuthenticated } = useAuth();

  return <Header wishlistCount={items.length} isAuthenticated={isAuthenticated} />;
}
