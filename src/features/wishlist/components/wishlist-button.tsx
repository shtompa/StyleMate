"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/features/wishlist/hooks/use-wishlist";
import type { Outfit, OutfitProduct } from "@/types/domain";

interface WishlistButtonProps {
  itemId: string;
  itemType: "outfit" | "product";
  itemLabel: string;
  outfit?: Outfit;
  product?: OutfitProduct;
  variant?: "icon" | "button";
}

export function WishlistButton({
  itemId,
  itemType,
  itemLabel,
  outfit,
  product,
  variant = "icon",
}: WishlistButtonProps) {
  const { isSaved, toggleItem } = useWishlist();
  const saved = isSaved(itemId, itemType);

  if (variant === "button") {
    return (
      <button
        type="button"
        aria-pressed={saved}
        onClick={() => toggleItem({ itemId, itemType, outfit, product })}
        className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
          saved
            ? "bg-[var(--accent)] text-white"
            : "border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:border-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
        }`}
      >
        <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} aria-hidden="true" />
        {saved ? "Saved to Wishlist" : "Save to Wishlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${itemLabel} from wishlist` : `Save ${itemLabel} to wishlist`}
      onClick={() => toggleItem({ itemId, itemType, outfit, product })}
      className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${
        saved ? "text-[var(--accent)]" : "text-[var(--text-primary)] hover:text-[var(--accent)]"
      }`}
    >
      <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} aria-hidden="true" />
    </button>
  );
}
