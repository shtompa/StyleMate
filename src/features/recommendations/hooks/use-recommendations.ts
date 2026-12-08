"use client";

import { useQuery } from "@tanstack/react-query";
import { recommendationService } from "@/features/recommendations/services/recommendation-service";
import type { UserPreferences } from "@/types/domain";

export function useRecommendations(preferences: UserPreferences | null, enabled = true) {
  return useQuery({
    queryKey: ["recommendations", preferences],
    queryFn: () =>
      preferences
        ? recommendationService.generateForPreferences(preferences)
        : recommendationService.getForCurrentUser(),
    enabled,
  });
}
