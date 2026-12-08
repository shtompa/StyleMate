import { mapOutfitDtoToOutfit } from "@/features/outfits/services/outfit-mapper";
import type { RecommendationResponseDto } from "@/types/api";
import type { RecommendationResult } from "@/types/domain";

export function mapRecommendationResponseDto(dto: RecommendationResponseDto): RecommendationResult {
  return {
    exactMatches: dto.exact_matches,
    fallbackReason: dto.fallback_reason,
    items: dto.items.map((item) => ({
      outfit: mapOutfitDtoToOutfit(item.outfit),
      matchScore: item.match_score,
      matchedCriteria: item.matched_criteria,
    })),
  };
}
