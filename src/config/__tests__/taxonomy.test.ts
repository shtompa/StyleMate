import { describe, expect, it } from "vitest";
import {
  BUDGET_TIERS,
  FASHION_CATEGORIES,
  FASHION_STYLES,
  OCCASIONS,
  SEASONS,
  getBudgetTierById,
} from "@/config/taxonomy";
import { outfitQuerySchema } from "@/features/outfits/schemas/outfit-query.schema";

describe("Canonical fashion taxonomy", () => {
  it("exposes 7 canonical styles, 6 occasions, 4 seasons, and 5 budget tiers", () => {
    expect(FASHION_CATEGORIES).toHaveLength(2);
    expect(FASHION_STYLES).toHaveLength(7);
    expect(OCCASIONS).toHaveLength(6);
    expect(SEASONS).toHaveLength(4);
    expect(BUDGET_TIERS).toHaveLength(5);
  });

  it("resolves budget tier bounds by id", () => {
    const mid = getBudgetTierById("3000-5000");
    expect(mid).toEqual({
      id: "3000-5000",
      label: "₹3,000–₹5,000",
      min: 3000,
      max: 5000,
    });
    expect(getBudgetTierById("unknown")).toBeUndefined();
  });

  it("parses and normalizes valid outfit query parameters", () => {
    const parsed = outfitQuerySchema.parse({
      category: "men",
      style: "smart-casual",
      occasion: "date-night",
      page: "2",
      limit: "12",
      sortBy: "price-asc",
    });

    expect(parsed.page).toBe(2);
    expect(parsed.limit).toBe(12);
    expect(parsed.sortBy).toBe("price-asc");
  });
});
