import { describe, expect, it } from "vitest";
import { filterAndSortOutfits } from "@/features/outfits/utils/outfit-filters";
import { MOCK_OUTFITS } from "@mocks/data/outfits";
import { mapOutfitDtoToOutfit } from "@/features/outfits/services/outfit-mapper";

const domainOutfits = MOCK_OUTFITS.map(mapOutfitDtoToOutfit);

describe("filterAndSortOutfits", () => {
  it("filters by combinable category, style, and budget bounds", () => {
    const result = filterAndSortOutfits(domainOutfits, {
      category: "men",
      style: "smart-casual",
      minBudget: 3000,
      maxBudget: 12000,
      page: 1,
      limit: 12,
    });

    expect(result.items.length).toBeGreaterThan(0);
    for (const outfit of result.items) {
      expect(outfit.category).toBe("men");
      expect(outfit.styles).toContain("smart-casual");
      expect(outfit.estimatedPrice).toBeGreaterThanOrEqual(3000);
      expect(outfit.estimatedPrice).toBeLessThanOrEqual(12000);
    }
  });

  it("supports keyword search across outfit name, description, and product brands", () => {
    const result = filterAndSortOutfits(domainOutfits, { q: "linen", page: 1, limit: 12 });
    expect(result.items.length).toBeGreaterThan(0);
    expect(
      result.items.every(
        (o) =>
          o.name.toLowerCase().includes("linen") ||
          o.description.toLowerCase().includes("linen") ||
          o.products.some((p) => p.name.toLowerCase().includes("linen"))
      )
    ).toBe(true);
  });

  it("sorts by price-asc and paginates accurately", () => {
    const page1 = filterAndSortOutfits(domainOutfits, { sortBy: "price-asc", page: 1, limit: 4 });
    expect(page1.items).toHaveLength(4);
    expect(page1.total).toBe(domainOutfits.length);
    expect(page1.totalPages).toBe(Math.ceil(domainOutfits.length / 4));
    expect(page1.items[0].estimatedPrice).toBeLessThanOrEqual(page1.items[1].estimatedPrice);
  });
});
