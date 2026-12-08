import {
  mapOutfitDtoToOutfit,
  mapProductDtoToProduct,
} from "@/features/outfits/services/outfit-mapper";
import type { WishlistItemDto } from "@/types/api";
import type { WishlistItem } from "@/types/domain";

export function mapWishlistItemDtoToWishlistItem(dto: WishlistItemDto): WishlistItem {
  return {
    id: dto.id,
    itemId: dto.item_id,
    itemType: dto.item_type,
    createdAt: dto.created_at,
    outfit: dto.outfit ? mapOutfitDtoToOutfit(dto.outfit) : undefined,
    product: dto.product ? mapProductDtoToProduct(dto.product) : undefined,
  };
}
