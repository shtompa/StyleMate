"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  getBudgetTierById,
  type FashionCategory,
  type FashionStyle,
  type Occasion,
  type OutfitSortBy,
  type Season,
} from "@/config/taxonomy";
import { outfitQuerySchema } from "@/features/outfits/schemas/outfit-query.schema";
import type { OutfitQueryParams } from "@/types/domain";

export interface ExploreFilterState extends OutfitQueryParams {
  budgetTierId?: string;
}

export function useExploreFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo<ExploreFilterState>(() => {
    const raw = Object.fromEntries(searchParams.entries());
    const budgetTierId = typeof raw.budget === "string" ? raw.budget : undefined;
    const tier = budgetTierId ? getBudgetTierById(budgetTierId) : undefined;

    const parsed = outfitQuerySchema.safeParse({
      ...raw,
      minBudget: tier ? tier.min : raw.minBudget,
      maxBudget: tier && tier.max !== null ? tier.max : raw.maxBudget,
    });

    if (!parsed.success) {
      return { page: 1, limit: 9, sortBy: "popular" };
    }

    return {
      ...parsed.data,
      budgetTierId: tier?.id,
    };
  }, [searchParams]);

  const updateParams = useCallback(
    (updates: Record<string, string | number | undefined>) => {
      const next = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(updates)) {
        if (value === undefined || value === "") {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      }

      if (!("page" in updates)) {
        next.delete("page");
      }

      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const setCategory = useCallback(
    (category?: FashionCategory) =>
      updateParams({ category: filters.category === category ? undefined : category }),
    [filters.category, updateParams]
  );

  const setStyle = useCallback(
    (style?: FashionStyle) => updateParams({ style: filters.style === style ? undefined : style }),
    [filters.style, updateParams]
  );

  const setOccasion = useCallback(
    (occasion?: Occasion) =>
      updateParams({ occasion: filters.occasion === occasion ? undefined : occasion }),
    [filters.occasion, updateParams]
  );

  const setSeason = useCallback(
    (season?: Season) => updateParams({ season: filters.season === season ? undefined : season }),
    [filters.season, updateParams]
  );

  const setBudgetTier = useCallback(
    (budgetId?: string) =>
      updateParams({ budget: filters.budgetTierId === budgetId ? undefined : budgetId }),
    [filters.budgetTierId, updateParams]
  );

  const setSearchQuery = useCallback((q: string) => updateParams({ q }), [updateParams]);

  const setSortBy = useCallback((sortBy: OutfitSortBy) => updateParams({ sortBy }), [updateParams]);

  const setPage = useCallback((page: number) => updateParams({ page }), [updateParams]);

  const clearAll = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  return {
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
  };
}
