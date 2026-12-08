"use client";

import { useQuery } from "@tanstack/react-query";
import { outfitService } from "@/features/outfits/services/outfit-service";

export function useOutfitDetails(slug: string) {
  return useQuery({
    queryKey: ["outfit", slug],
    queryFn: () => outfitService.getOutfitBySlug(slug),
    enabled: Boolean(slug),
  });
}
