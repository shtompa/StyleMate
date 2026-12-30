"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { SlidersHorizontal, X } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/shared/pagination";
import {
  BUDGET_TIERS,
  FASHION_CATEGORIES,
  FASHION_STYLES,
  OCCASIONS,
  SEASONS,
  type OutfitSortBy,
} from "@/config/taxonomy";
import { useExploreFilters } from "@/features/outfits/hooks/use-explore-filters";
import { useOutfits } from "@/features/outfits/hooks/use-outfits";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";
import { OutfitFilters } from "./outfit-filters";
import { OutfitGrid } from "./outfit-grid";
import { OutfitSearchBar } from "./outfit-search-bar";

const FilterDrawer = dynamic(() => import("@/components/ui/drawer").then((mod) => mod.Drawer), {
  ssr: false,
});

export function ExploreView() {
  const [filtersOpen, setFiltersOpen] = useState(false);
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

  const activeChips: Array<{ key: string; label: string; onRemove: () => void }> = [];
  if (filters.category) {
    const label = FASHION_CATEGORIES.find((c) => c.id === filters.category)?.label;
    if (label) {
      activeChips.push({
        key: "category",
        label,
        onRemove: () => setCategory(undefined),
      });
    }
  }
  if (filters.style) {
    const label = FASHION_STYLES.find((s) => s.id === filters.style)?.label;
    if (label) {
      activeChips.push({
        key: "style",
        label,
        onRemove: () => setStyle(undefined),
      });
    }
  }
  if (filters.occasion) {
    const label = OCCASIONS.find((o) => o.id === filters.occasion)?.label;
    if (label) {
      activeChips.push({
        key: "occasion",
        label,
        onRemove: () => setOccasion(undefined),
      });
    }
  }
  if (filters.season) {
    const label = SEASONS.find((s) => s.id === filters.season)?.label;
    if (label) {
      activeChips.push({
        key: "season",
        label,
        onRemove: () => setSeason(undefined),
      });
    }
  }
  if (filters.budgetTierId) {
    const label = BUDGET_TIERS.find((b) => b.id === filters.budgetTierId)?.label;
    if (label) {
      activeChips.push({
        key: "budget",
        label,
        onRemove: () => setBudgetTier(undefined),
      });
    }
  }
  if (filters.q) {
    activeChips.push({
      key: "q",
      label: `“${filters.q}”`,
      onRemove: () => setSearchQuery(""),
    });
  }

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
      {/* Editorial Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-medium text-[var(--accent)]">Curated archive</p>
          <h1 className="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--text-primary)] md:text-6xl">
            Explore outfits
          </h1>
          <p className="tabular-nums mt-2 text-sm text-[var(--text-secondary)]">
            {data
              ? `Showing ${data.items.length} of ${data.total} curated combinations`
              : "Browse outfit formulas by style, occasion, season, and budget."}
          </p>
        </div>
      </div>

      {/* Modern Full-Width Hybrid Sticky Toolbar */}
      <div className="sticky top-16 z-30 -mx-4 mb-6 border-y border-[var(--border)] bg-[var(--bg-glass)] px-4 py-3.5 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 items-center gap-2.5">
            <Button
              variant={activeChips.length > 0 ? "primary" : "outline"}
              size="sm"
              onClick={() => setFiltersOpen(true)}
              className="shrink-0"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Filters
              {activeChips.length > 0 ? (
                <span className="tabular-nums ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[11px] font-semibold text-white">
                  {activeChips.length}
                </span>
              ) : null}
            </Button>

            <OutfitSearchBar
              key={filters.q ?? ""}
              initialValue={filters.q ?? ""}
              onSearch={setSearchQuery}
            />
          </div>

          <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar md:justify-end">
            {/* Instant Category Toggle Pills */}
            <div
              role="group"
              aria-label="Quick category filter"
              className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-secondary)] p-1"
            >
              {FASHION_CATEGORIES.map((category) => {
                const isActive = filters.category === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCategory(isActive ? undefined : category.id)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[var(--shadow-soft)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <label htmlFor="outfit-sort" className="sr-only">
              Sort outfits
            </label>
            <select
              id="outfit-sort"
              value={filters.sortBy ?? "popular"}
              onChange={(event) => setSortBy(event.target.value as OutfitSortBy)}
              className="shrink-0 rounded-full bg-[var(--bg-secondary)] px-4 py-2 text-base font-medium text-[var(--text-primary)] sm:text-xs"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Removable Active Filter Chips Row */}
        {activeChips.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 pt-1">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.onRemove}
                aria-label={`Remove filter ${chip.label}`}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white"
              >
                {chip.label}
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="shrink-0 whitespace-nowrap px-2 py-1 text-xs font-medium text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)]"
            >
              Clear all
            </button>
          </div>
        ) : null}
      </div>

      {/* Full-Width 12-Col Editorial Gallery */}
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

      {data ? (
        <Pagination page={data.page} totalPages={data.totalPages} onPageChange={setPage} />
      ) : null}

      <FilterDrawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title="Filter Outfits"
        footer={
          <div className="flex items-center justify-between gap-3">
            <Button variant="ghost" onClick={clearAll}>
              Reset
            </Button>
            <Button variant="primary" className="flex-1" onClick={() => setFiltersOpen(false)}>
              {data ? `Show ${data.total} outfits` : "Apply Filters"}
            </Button>
          </div>
        }
      >
        {filterPanel}
      </FilterDrawer>
    </PageContainer>
  );
}
