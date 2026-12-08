import type {
  FashionCategory,
  FashionStyle,
  Occasion,
  OutfitSortBy,
  PreferredColor,
  Season,
} from "@/config/taxonomy";

export interface OutfitProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  currency: "INR";
  imageUrl: string;
  productUrl: string;
}

export interface Outfit {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: FashionCategory;
  styles: FashionStyle[];
  occasions: Occasion[];
  seasons: Season[];
  colors: Exclude<PreferredColor, "any">[];
  imageUrl: string;
  estimatedPrice: number;
  products: OutfitProduct[];
  stylingTips: string[];
  popularity: number;
  isTrending: boolean;
  createdAt: string;
}

export interface OutfitQueryParams {
  q?: string;
  category?: FashionCategory;
  style?: FashionStyle;
  occasion?: Occasion;
  season?: Season;
  minBudget?: number;
  maxBudget?: number;
  sortBy?: OutfitSortBy;
  page?: number;
  limit?: number;
}

export interface UserPreferences {
  category: FashionCategory;
  styles: FashionStyle[];
  occasions: Occasion[];
  budget: {
    min: number;
    max: number | null;
    tierId: string;
  };
  preferredColors: PreferredColor[];
}

export interface RecommendedOutfit {
  outfit: Outfit;
  matchScore: number;
  matchedCriteria: string[];
}

export interface RecommendationResult {
  exactMatches: boolean;
  fallbackReason?: string;
  items: RecommendedOutfit[];
}

export interface WishlistItem {
  id: string;
  itemId: string;
  itemType: "outfit" | "product";
  createdAt: string;
  outfit?: Outfit;
  product?: OutfitProduct;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  preferences?: UserPreferences;
}

export interface CategorySummary {
  id: FashionCategory;
  label: string;
  count: number;
  coverImageUrl: string;
}
