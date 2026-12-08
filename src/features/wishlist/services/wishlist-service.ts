import { apiClient } from "@/services/api/client";
import { API_ENDPOINTS } from "@/services/api/endpoints";
import { mapWishlistItemDtoToWishlistItem } from "@/features/wishlist/services/wishlist-mapper";
import type { WishlistItemDto } from "@/types/api";
import type { WishlistItem } from "@/types/domain";

export const wishlistService = {
  async getWishlist(): Promise<WishlistItem[]> {
    const dtos = await apiClient.get<WishlistItemDto[]>(API_ENDPOINTS.wishlist);
    return dtos.map(mapWishlistItemDtoToWishlistItem);
  },

  async addItem(itemId: string, itemType: "outfit" | "product"): Promise<WishlistItem> {
    const dto = await apiClient.post<WishlistItemDto>(API_ENDPOINTS.wishlist, {
      itemId,
      itemType,
    });
    return mapWishlistItemDtoToWishlistItem(dto);
  },

  async mergeGuestItems(
    items: Array<{ itemId: string; itemType: "outfit" | "product" }>
  ): Promise<WishlistItem[]> {
    const dtos = await apiClient.post<WishlistItemDto[]>(API_ENDPOINTS.wishlistMerge, {
      items,
    });
    return dtos.map(mapWishlistItemDtoToWishlistItem);
  },

  async removeItem(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.wishlistItem(id));
  },
};
