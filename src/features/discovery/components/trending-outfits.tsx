"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { RevealBlock } from "@/components/motion/motion-primitives";
import { OutfitGrid } from "@/features/outfits/components/outfit-grid";
import { useOutfits } from "@/features/outfits/hooks/use-outfits";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";

export function TrendingOutfits() {
  const { data, isLoading, error, refetch } = useOutfits({ sortBy: "popular", page: 1, limit: 4 });

  return (
    <section className="py-20 md:py-28" id="trending">
      <PageContainer>
        <RevealBlock>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-medium text-[var(--accent)]">Curated formulas</p>
              <h2 className="font-serif text-4xl font-normal tracking-[-0.02em] text-[var(--text-primary)] md:text-5xl">
                Trending outfits
              </h2>
            </div>
            <Link
              href="/explore"
              className="inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--bg-secondary)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
            >
              View all looks
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </RevealBlock>

        <OutfitGrid
          columns={4}
          outfits={data?.items ?? []}
          isLoading={isLoading}
          error={error ? error.message : null}
          onRetry={() => void refetch()}
          renderWishlistAction={(outfit) => (
            <WishlistButton
              itemId={outfit.id}
              itemType="outfit"
              itemLabel={outfit.name}
              outfit={outfit}
            />
          )}
        />
      </PageContainer>
    </section>
  );
}
