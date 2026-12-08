import { http, HttpResponse } from "msw";
import { MOCK_OUTFITS } from "@mocks/data/outfits";
import { mapOutfitDtoToOutfit } from "@/features/outfits/services/outfit-mapper";
import { generateRecommendations } from "@/features/recommendations/utils/recommendation-engine";
import { toOutfitDto } from "./outfits";
import { getAuthenticatedUserFromRequest } from "./auth";
import type { UserPreferences } from "@/types/domain";

export const recommendationHandlers = [
  http.post("*/api/recommendations", async ({ request }) => {
    const prefs = (await request.json()) as UserPreferences;
    const domainOutfits = MOCK_OUTFITS.map(mapOutfitDtoToOutfit);
    const result = generateRecommendations(domainOutfits, prefs);

    return HttpResponse.json({
      data: {
        exact_matches: result.exactMatches,
        fallback_reason: result.fallbackReason,
        items: result.items.map((entry) => ({
          outfit: toOutfitDto(entry.outfit),
          match_score: entry.matchScore,
          matched_criteria: entry.matchedCriteria,
        })),
      },
    });
  }),

  http.get("*/api/recommendations", ({ request }) => {
    const user = getAuthenticatedUserFromRequest(request);
    const prefs: UserPreferences = user?.preferences ?? {
      category: "women",
      styles: ["minimalist", "old-money"],
      occasions: ["office", "date-night"],
      budget: { min: 3000, max: 15000, tierId: "5000-10000" },
      preferredColors: ["beige", "black"],
    };

    const domainOutfits = MOCK_OUTFITS.map(mapOutfitDtoToOutfit);
    const result = generateRecommendations(domainOutfits, prefs);

    return HttpResponse.json({
      data: {
        exact_matches: result.exactMatches,
        fallback_reason: result.fallbackReason,
        items: result.items.map((entry) => ({
          outfit: toOutfitDto(entry.outfit),
          match_score: entry.matchScore,
          matched_criteria: entry.matchedCriteria,
        })),
      },
    });
  }),
];
