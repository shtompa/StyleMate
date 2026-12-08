"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { RevealBlock } from "@/components/motion/motion-primitives";
import { OutfitGrid } from "@/features/outfits/components/outfit-grid";
import { useOutfits } from "@/features/outfits/hooks/use-outfits";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";

export function TrendingOutfits() {
  const { data, isLoading, error, refetch } = useOutfits({ sortBy: "popular", page: 1, limit: 3 });

  return (
    <section className="border-b border-[var(--border)] py-16 md:py-24" id="trending">
      <PageContainer>
        <RevealBlock>
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                Curated Formulas
              </p>
              <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)] md:text-4xl">
                Trending Outfits
              </h2>
            </div>
            <Link
              href="/explore"
              className="inline-flex w-fit items-center gap-1 border-b border-[var(--text-primary)] pb-0.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              View All Looks
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </RevealBlock>

        <OutfitGrid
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
