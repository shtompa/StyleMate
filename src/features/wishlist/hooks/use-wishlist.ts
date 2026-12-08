"use client";

import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/toast";
import { useWishlistStore } from "@/features/wishlist/stores/wishlist-store";
import { wishlistService } from "@/features/wishlist/services/wishlist-service";
import { useHasHydrated } from "@/hooks/use-has-hydrated";
import { authTokenStorage } from "@/services/auth/token-storage";
import type { Outfit, OutfitProduct, WishlistItem } from "@/types/domain";

export const WISHLIST_QUERY_KEY = ["wishlist"] as const;

export function useWishlist() {
  const hasHydrated = useHasHydrated();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const token = hasHydrated ? authTokenStorage.getToken() : null;
  const isAuthenticated = Boolean(token);

  const guestItems = useWishlistStore((state) => state.items);
  const addGuestItem = useWishlistStore((state) => state.addGuestItem);
  const removeGuestItem = useWishlistStore((state) => state.removeGuestItem);

  useEffect(() => {
    void useWishlistStore.persist.rehydrate();
  }, []);

  const authQuery = useQuery({
    queryKey: WISHLIST_QUERY_KEY,
    queryFn: () => wishlistService.getWishlist(),
    enabled: isAuthenticated,
  });

  const addMutation = useMutation({
    mutationFn: ({ itemId, itemType }: { itemId: string; itemType: "outfit" | "product" }) =>
      wishlistService.addItem(itemId, itemType),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY });
      showToast("Saved to your wishlist");
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : "Could not save item", "error");
    },
  });

  const removeMutation = useMutation({
    mutationFn: (id: string) => wishlistService.removeItem(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY });
      showToast("Removed from wishlist");
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : "Could not remove item", "error");
    },
  });

  const items: WishlistItem[] = isAuthenticated
    ? (authQuery.data ?? [])
    : hasHydrated
      ? guestItems
      : [];

  function isSaved(itemId: string, itemType: "outfit" | "product"): boolean {
    return items.some((item) => item.itemId === itemId && item.itemType === itemType);
  }

  function toggleItem(params: {
    itemId: string;
    itemType: "outfit" | "product";
    outfit?: Outfit;
    product?: OutfitProduct;
  }) {
    const existing = items.find(
      (item) => item.itemId === params.itemId && item.itemType === params.itemType
    );

    if (isAuthenticated) {
      if (existing) {
        removeMutation.mutate(existing.id);
      } else {
        addMutation.mutate({ itemId: params.itemId, itemType: params.itemType });
      }
      return;
    }

    if (existing) {
      removeGuestItem(params.itemId, params.itemType);
      showToast("Removed from local wishlist");
    } else {
      addGuestItem(params);
      showToast("Saved to local wishlist");
    }
  }

  function removeByItem(item: WishlistItem) {
    if (isAuthenticated) {
      removeMutation.mutate(item.id);
      return;
    }
    removeGuestItem(item.itemId, item.itemType);
    showToast("Removed from local wishlist");
  }

  return {
    items,
    isAuthenticated,
    isLoading: !hasHydrated || (isAuthenticated && authQuery.isLoading),
    error: isAuthenticated && authQuery.error ? authQuery.error.message : null,
    refetch: authQuery.refetch,
    isSaved,
    toggleItem,
    removeByItem,
  };
}
