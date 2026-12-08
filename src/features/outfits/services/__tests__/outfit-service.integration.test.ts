import { describe, expect, it } from "vitest";
import { outfitService } from "@/features/outfits/services/outfit-service";
import { AppApiError } from "@/services/api/errors";

describe("outfitService (MSW integration)", () => {
  it("fetches and normalizes paginated outfits with query filters", async () => {
    const result = await outfitService.getOutfits({
      category: "men",
      page: 1,
      limit: 6,
      sortBy: "popular",
    });

    expect(result.items.length).toBeGreaterThan(0);
    expect(result.items.every((item) => item.category === "men")).toBe(true);
  });

  it("fetches outfit details and similar outfits by slug", async () => {
    const list = await outfitService.getOutfits({ page: 1, limit: 1 });
    const slug = list.items[0].slug;

    const detail = await outfitService.getOutfitBySlug(slug);
    expect(detail.outfit.slug).toBe(slug);
    expect(detail.outfit.products.length).toBeGreaterThan(0);
  });

  it("throws normalized AppApiError 404 for unknown slug", async () => {
    await expect(outfitService.getOutfitBySlug("non-existent-outfit")).rejects.toMatchObject({
      code: "NOT_FOUND",
      status: 404,
    });
    await expect(outfitService.getOutfitBySlug("non-existent-outfit")).rejects.toBeInstanceOf(
      AppApiError
    );
  });
});
