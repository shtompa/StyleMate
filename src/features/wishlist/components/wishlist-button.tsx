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
        className={`inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
          saved
            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg-primary)]"
            : "border-[var(--text-primary)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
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
      className={`p-1.5 transition-colors ${
        saved ? "text-[var(--accent)]" : "text-[var(--text-secondary)] hover:text-[var(--accent)]"
      }`}
    >
      <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} aria-hidden="true" />
    </button>
  );
}
