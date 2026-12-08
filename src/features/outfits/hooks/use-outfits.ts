"use client";

import { useQuery } from "@tanstack/react-query";
import { outfitService } from "@/features/outfits/services/outfit-service";
import type { OutfitQueryParams } from "@/types/domain";

export function useOutfits(params: OutfitQueryParams = {}) {
  return useQuery({
    queryKey: ["outfits", params],
    queryFn: () => outfitService.getOutfits(params),
  });
}
