import { apiClient } from "@/services/api/client";
import { API_ENDPOINTS } from "@/services/api/endpoints";
import {
  mapOutfitDetailDto,
  mapPaginatedOutfitsDto,
} from "@/features/outfits/services/outfit-mapper";
import type { OutfitDetailResponseDto, OutfitDto, PaginatedResponse } from "@/types/api";
import type { CategorySummary, Outfit, OutfitQueryParams } from "@/types/domain";

export const outfitService = {
  async getOutfits(params: OutfitQueryParams = {}): Promise<PaginatedResponse<Outfit>> {
    const dto = await apiClient.get<PaginatedResponse<OutfitDto>>(API_ENDPOINTS.outfits, {
      params: {
        q: params.q,
        category: params.category,
        style: params.style,
        occasion: params.occasion,
        season: params.season,
        minBudget: params.minBudget,
        maxBudget: params.maxBudget,
        sortBy: params.sortBy,
        page: params.page,
        limit: params.limit,
      },
    });
    return mapPaginatedOutfitsDto(dto);
  },

  async getOutfitBySlug(slug: string): Promise<{ outfit: Outfit; similarOutfits: Outfit[] }> {
    const dto = await apiClient.get<OutfitDetailResponseDto>(API_ENDPOINTS.outfitBySlug(slug));
    return mapOutfitDetailDto(dto);
  },

  async getCategories(): Promise<CategorySummary[]> {
    return apiClient.get<CategorySummary[]>(API_ENDPOINTS.categories);
  },
};
