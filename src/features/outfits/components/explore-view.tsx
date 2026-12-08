"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { SlidersHorizontal } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/shared/pagination";

const MobileFilterDrawer = dynamic(
  () => import("@/components/ui/drawer").then((mod) => mod.Drawer),
  { ssr: false }
);
import type { OutfitSortBy } from "@/config/taxonomy";
import { useExploreFilters } from "@/features/outfits/hooks/use-explore-filters";
import { useOutfits } from "@/features/outfits/hooks/use-outfits";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";
import { OutfitFilters } from "./outfit-filters";
import { OutfitGrid } from "./outfit-grid";
import { OutfitSearchBar } from "./outfit-search-bar";

export function ExploreView() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const {
    filters,
    setCategory,
    setStyle,
    setOccasion,
    setSeason,
    setBudgetTier,
    setSearchQuery,
    setSortBy,
    setPage,
    clearAll,
  } = useExploreFilters();

  const { data, isLoading, error, refetch } = useOutfits({
    q: filters.q,
    category: filters.category,
    style: filters.style,
    occasion: filters.occasion,
    season: filters.season,
    minBudget: filters.minBudget,
    maxBudget: filters.maxBudget,
    sortBy: filters.sortBy,
    page: filters.page,
    limit: filters.limit,
  });

  const filterPanel = (
    <OutfitFilters
      filters={filters}
      onCategoryChange={setCategory}
      onStyleChange={setStyle}
      onOccasionChange={setOccasion}
      onSeasonChange={setSeason}
      onBudgetChange={setBudgetTier}
      onClearAll={clearAll}
    />
  );

  return (
    <PageContainer className="py-10 md:py-14">
      <div className="mb-8 border-b border-[var(--border)] pb-6">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
          Curated Archive
        </p>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif text-4xl font-medium text-[var(--text-primary)]">
              Explore Outfits
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {data
                ? `Showing ${data.items.length} of ${data.total} curated combinations`
                : "Browse outfit formulas by style, occasion, season, and budget."}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <OutfitSearchBar initialValue={filters.q ?? ""} onSearch={setSearchQuery} />

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Filters
            </Button>

            <label htmlFor="outfit-sort" className="sr-only">
              Sort outfits
            </label>
            <select
              id="outfit-sort"
              value={filters.sortBy ?? "popular"}
              onChange={(event) => setSortBy(event.target.value as OutfitSortBy)}
              className="border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside aria-label="Outfit filters" className="hidden lg:col-span-3 lg:block">
          {filterPanel}
        </aside>

        <div className="lg:col-span-9">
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

          {data ? (
            <Pagination page={data.page} totalPages={data.totalPages} onPageChange={setPage} />
          ) : null}
        </div>
      </div>

      <MobileFilterDrawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title="Filter Outfits"
      >
        {filterPanel}
      </MobileFilterDrawer>
    </PageContainer>
  );
}
