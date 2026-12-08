import { describe, expect, it } from "vitest";
import { generateRecommendations } from "@/features/recommendations/utils/recommendation-engine";
import { MOCK_OUTFITS } from "@mocks/data/outfits";
import { mapOutfitDtoToOutfit } from "@/features/outfits/services/outfit-mapper";

const domainOutfits = MOCK_OUTFITS.map(mapOutfitDtoToOutfit);

describe("generateRecommendations", () => {
  it("ranks exact category + style + occasion matches highest with matchedCriteria", () => {
    const result = generateRecommendations(domainOutfits, {
      category: "men",
      styles: ["smart-casual"],
      occasions: ["date-night"],
      budget: { min: 5000, max: 12000, tierId: "5000-10000" },
      preferredColors: ["beige", "black"],
    });

    expect(result.exactMatches).toBe(true);
    expect(result.items.length).toBeGreaterThan(0);
    expect(result.items[0].outfit.category).toBe("men");
    expect(result.items[0].matchScore).toBeGreaterThan(50);
    expect(result.items[0].matchedCriteria.length).toBeGreaterThan(0);
  });

  it("returns fallback alternative suggestions with explanation when no exact match meets criteria", () => {
    const result = generateRecommendations(domainOutfits, {
      category: "women",
      styles: ["traditional"],
      occasions: ["travel"],
      budget: { min: 0, max: 500, tierId: "under-1000" },
      preferredColors: ["black"],
    });

    expect(result.exactMatches).toBe(false);
    expect(result.fallbackReason).toBeTruthy();
    expect(result.items.length).toBeGreaterThan(0);
  });
});
