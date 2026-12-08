import type { ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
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
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {outfits.map((outfit, index) => (
        <OutfitCard
          key={outfit.id}
          outfit={outfit}
          priority={index === 0}
          wishlistSlot={renderWishlistAction ? renderWishlistAction(outfit) : undefined}
          badgeSlot={renderBadge ? renderBadge(outfit) : undefined}
        />
      ))}
    </div>
  );
}
