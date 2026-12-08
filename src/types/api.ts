import type {
  FashionCategory,
  FashionStyle,
  Occasion,
  PreferredColor,
  Season,
} from "@/config/taxonomy";

export interface ApiError {
  code: string;
  message: string;
  status: number;
  details?: Record<string, string[]>;
}

export interface ApiResponse<T> {
  data: T;
  meta?: Record<string, unknown>;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface OutfitProductDto {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  currency: "INR";
  image_url: string;
  product_url: string;
}

export interface OutfitDto {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: FashionCategory;
  styles: FashionStyle[];
  occasions: Occasion[];
  seasons: Season[];
  colors: Exclude<PreferredColor, "any">[];
  image_url: string;
  estimated_price: number;
  products: OutfitProductDto[];
  styling_tips: string[];
  popularity: number;
  is_trending: boolean;
  created_at: string;
}

export interface OutfitDetailResponseDto {
  outfit: OutfitDto;
  similar_outfits: OutfitDto[];
}

export interface WishlistItemDto {
  id: string;
  item_id: string;
  item_type: "outfit" | "product";
  created_at: string;
  outfit?: OutfitDto;
  product?: OutfitProductDto;
}

export interface RecommendationItemDto {
  outfit: OutfitDto;
  match_score: number;
  matched_criteria: string[];
}

export interface RecommendationResponseDto {
  exact_matches: boolean;
  fallback_reason?: string;
  items: RecommendationItemDto[];
}

export interface AuthSessionDto {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatar_url?: string;
  };
}
