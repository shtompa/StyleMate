import type {
  OutfitDetailResponseDto,
  OutfitDto,
  OutfitProductDto,
  PaginatedResponse,
} from "@/types/api";
import type { Outfit, OutfitProduct } from "@/types/domain";

export function mapProductDtoToProduct(dto: OutfitProductDto): OutfitProduct {
  return {
    id: dto.id,
    name: dto.name,
    brand: dto.brand,
    category: dto.category,
    price: dto.price,
    currency: dto.currency,
    imageUrl: dto.image_url,
    productUrl: dto.product_url,
  };
}

export function mapOutfitDtoToOutfit(dto: OutfitDto): Outfit {
  return {
    id: dto.id,
    slug: dto.slug,
    name: dto.name,
    description: dto.description,
    category: dto.category,
    styles: dto.styles,
    occasions: dto.occasions,
    seasons: dto.seasons,
    colors: dto.colors,
    imageUrl: dto.image_url,
    estimatedPrice: dto.estimated_price,
    products: dto.products.map(mapProductDtoToProduct),
    stylingTips: dto.styling_tips,
    popularity: dto.popularity,
    isTrending: dto.is_trending,
    createdAt: dto.created_at,
  };
}

export function mapPaginatedOutfitsDto(
  dto: PaginatedResponse<OutfitDto>
): PaginatedResponse<Outfit> {
  return {
    items: dto.items.map(mapOutfitDtoToOutfit),
    total: dto.total,
    page: dto.page,
    limit: dto.limit,
    totalPages: dto.totalPages,
  };
}

export function mapOutfitDetailDto(dto: OutfitDetailResponseDto): {
  outfit: Outfit;
  similarOutfits: Outfit[];
} {
  return {
    outfit: mapOutfitDtoToOutfit(dto.outfit),
    similarOutfits: dto.similar_outfits.map(mapOutfitDtoToOutfit),
  };
}
