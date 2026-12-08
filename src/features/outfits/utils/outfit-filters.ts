import type { PaginatedResponse } from "@/types/api";
import type { Outfit, OutfitQueryParams } from "@/types/domain";

export function filterAndSortOutfits(
  outfits: Outfit[],
  params: OutfitQueryParams
): PaginatedResponse<Outfit> {
  const query = params.q?.trim().toLowerCase();

  const filtered = outfits.filter((outfit) => {
    if (params.category && outfit.category !== params.category) return false;
    if (params.style && !outfit.styles.includes(params.style)) return false;
    if (params.occasion && !outfit.occasions.includes(params.occasion)) return false;
    if (params.season && !outfit.seasons.includes(params.season)) return false;
    if (params.minBudget !== undefined && outfit.estimatedPrice < params.minBudget) return false;
    if (params.maxBudget !== undefined && outfit.estimatedPrice > params.maxBudget) return false;

    if (query) {
      const haystack = [
        outfit.name,
        outfit.description,
        ...outfit.styles,
        ...outfit.occasions,
        ...outfit.products.map((p) => `${p.name} ${p.brand} ${p.category}`),
      ]
        .join(" ")
        .toLowerCase();

      if (!haystack.includes(query)) return false;
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (params.sortBy) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "price-asc":
        return a.estimatedPrice - b.estimatedPrice;
      case "price-desc":
        return b.estimatedPrice - a.estimatedPrice;
      case "popular":
      default:
        return b.popularity - a.popularity;
    }
  });

  const page = Math.max(1, params.page ?? 1);
  const limit = Math.max(1, params.limit ?? 9);
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;

  return {
    items: sorted.slice(start, start + limit),
    total,
    page,
    limit,
    totalPages,
  };
}
