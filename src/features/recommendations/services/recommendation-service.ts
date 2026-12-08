import { apiClient } from "@/services/api/client";
import { API_ENDPOINTS } from "@/services/api/endpoints";
import { mapRecommendationResponseDto } from "@/features/recommendations/services/recommendation-mapper";
import type { RecommendationResponseDto } from "@/types/api";
import type { RecommendationResult, UserPreferences } from "@/types/domain";

export const recommendationService = {
  async generateForPreferences(preferences: UserPreferences): Promise<RecommendationResult> {
    const dto = await apiClient.post<RecommendationResponseDto>(
      API_ENDPOINTS.recommendations,
      preferences
    );
    return mapRecommendationResponseDto(dto);
  },

  async getForCurrentUser(): Promise<RecommendationResult> {
    const dto = await apiClient.get<RecommendationResponseDto>(API_ENDPOINTS.recommendations);
    return mapRecommendationResponseDto(dto);
  },
};
