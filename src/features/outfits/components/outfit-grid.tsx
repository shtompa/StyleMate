"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { SafeImage } from "@/components/shared/safe-image";
import { Dialog } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import type { Outfit } from "@/types/domain";
import { OutfitCard } from "./outfit-card";

interface OutfitGridProps {
  outfits: Outfit[];
  isLoading: boolean;
  error: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  renderWishlistAction?: (outfit: Outfit) => ReactNode;
  renderBadge?: (outfit: Outfit) => ReactNode;
}

export function OutfitGridSkeleton() {
  return (
    <div>
      <p className="sr-only" role="status">
        Loading curated outfits
      </p>
      <div
        aria-label="Loading outfits"
        aria-busy="true"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <Skeleton className="aspect-[3/4] w-full border border-[var(--border)]" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function OutfitGrid({
  outfits,
  isLoading,
  error,
  onRetry,
  emptyTitle = "No outfits found",
  emptyDescription = "Try adjusting your filters or explore our full curated archive.",
  renderWishlistAction,
  renderBadge,
}: OutfitGridProps) {
  const [quickViewOutfit, setQuickViewOutfit] = useState<Outfit | null>(null);

  if (isLoading) {
    return <OutfitGridSkeleton />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (outfits.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionHref="/explore"
        actionLabel="Browse all outfits"
      />
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {outfits.map((outfit, index) => (
          <OutfitCard
            key={outfit.id}
            outfit={outfit}
            priority={index === 0}
            onQuickView={setQuickViewOutfit}
            wishlistSlot={renderWishlistAction ? renderWishlistAction(outfit) : undefined}
            badgeSlot={renderBadge ? renderBadge(outfit) : undefined}
          />
        ))}
      </div>

      <Dialog
        open={Boolean(quickViewOutfit)}
        onClose={() => setQuickViewOutfit(null)}
        title={quickViewOutfit?.name ?? "Outfit Quick View"}
      >
        {quickViewOutfit ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
              <div className="aspect-[3/4] overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] sm:col-span-2">
                <SafeImage
                  src={quickViewOutfit.imageUrl}
                  alt={quickViewOutfit.name}
                  width={300}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-3 sm:col-span-3">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {quickViewOutfit.description}
                </p>
                <div className="border-t border-[var(--border)] pt-3">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">
                    Included Pieces ({quickViewOutfit.products.length})
                  </p>
                  <ul className="space-y-2 text-xs">
                    {quickViewOutfit.products.map((product) => (
                      <li
                        key={product.id}
                        className="flex items-center justify-between border-b border-[var(--border)]/60 pb-1.5"
                      >
                        <div>
                          <p className="font-medium text-[var(--text-primary)]">{product.name}</p>
                          <p className="text-[11px] text-[var(--text-secondary)]">
                            {product.brand}
                          </p>
                        </div>
                        <PriceDisplay amount={product.price} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
              <div className="text-xs text-[var(--text-secondary)]">
                Est. Total:{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  <PriceDisplay amount={quickViewOutfit.estimatedPrice} />
                </span>
              </div>
              <Link
                href={`/outfits/${quickViewOutfit.slug}`}
                onClick={() => setQuickViewOutfit(null)}
                className="inline-flex items-center gap-1.5 border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Inspect Full Look
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : null}
      </Dialog>
    </>
  );
}
