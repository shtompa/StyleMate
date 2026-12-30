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
  columns?: 3 | 4;
  renderWishlistAction?: (outfit: Outfit) => ReactNode;
  renderBadge?: (outfit: Outfit) => ReactNode;
}

export function OutfitGridSkeleton({ columns = 3 }: { columns?: 3 | 4 }) {
  const gridCols =
    columns === 4
      ? "grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4"
      : "grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div>
      <p className="sr-only" role="status">
        Loading curated outfits
      </p>
      <div aria-label="Loading outfits" aria-busy="true" className={`grid ${gridCols}`}>
        {Array.from({ length: columns === 4 ? 8 : 6 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <Skeleton className="aspect-[3/4] w-full rounded-[var(--radius-media)]" />
            <div className="flex items-center justify-between gap-4">
              <Skeleton className="h-4 w-2/3 rounded-full" />
              <Skeleton className="h-4 w-16 rounded-full" />
            </div>
            <Skeleton className="h-3 w-1/2 rounded-full" />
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
  columns = 3,
  renderWishlistAction,
  renderBadge,
}: OutfitGridProps) {
  const [quickViewOutfit, setQuickViewOutfit] = useState<Outfit | null>(null);

  if (isLoading) {
    return <OutfitGridSkeleton columns={columns} />;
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

  const gridCols =
    columns === 4
      ? "grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4"
      : "grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <div className={`grid ${gridCols}`}>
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
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-5">
              <div className="aspect-[3/4] overflow-hidden rounded-[var(--radius-media)] bg-[var(--bg-secondary)] sm:col-span-2">
                <SafeImage
                  src={quickViewOutfit.imageUrl}
                  alt={quickViewOutfit.name}
                  width={360}
                  height={480}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="space-y-4 sm:col-span-3">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {quickViewOutfit.description}
                </p>
                <div className="space-y-2.5 border-t border-[var(--border)] pt-4">
                  <p className="text-xs font-medium text-[var(--accent)]">
                    Included pieces ({quickViewOutfit.products.length})
                  </p>
                  <ul className="divide-y divide-[var(--border)] text-xs font-medium">
                    {quickViewOutfit.products.map((product) => (
                      <li key={product.id} className="flex items-center justify-between py-2.5">
                        <div>
                          <p className="font-medium text-[var(--text-primary)]">{product.name}</p>
                          <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                            {product.brand}
                          </p>
                        </div>
                        <PriceDisplay amount={product.price} className="tabular-nums font-medium" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
              <div className="text-xs font-medium text-[var(--text-secondary)]">
                Est. Total{" "}
                <PriceDisplay
                  amount={quickViewOutfit.estimatedPrice}
                  className="tabular-nums ml-1 text-base font-semibold text-[var(--text-primary)]"
                />
              </div>
              <Link
                href={`/outfits/${quickViewOutfit.slug}`}
                onClick={() => setQuickViewOutfit(null)}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--text-primary)] px-6 py-2.5 text-xs font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)]"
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
