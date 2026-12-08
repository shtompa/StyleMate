export const FASHION_CATEGORIES = [
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
] as const;

export const FASHION_STYLES = [
  { id: "casual", label: "Casual" },
  { id: "smart-casual", label: "Smart Casual" },
  { id: "formal", label: "Formal" },
  { id: "streetwear", label: "Streetwear" },
  { id: "minimalist", label: "Minimalist" },
  { id: "old-money", label: "Old Money" },
  { id: "traditional", label: "Traditional / Ethnic" },
] as const;

export const OCCASIONS = [
  { id: "everyday", label: "Everyday" },
  { id: "office", label: "Office" },
  { id: "date-night", label: "Date Night" },
  { id: "party", label: "Party" },
  { id: "wedding", label: "Wedding" },
  { id: "travel", label: "Travel" },
] as const;

export const SEASONS = [
  { id: "summer", label: "Summer" },
  { id: "winter", label: "Winter" },
  { id: "monsoon", label: "Monsoon" },
  { id: "all-season", label: "All Season" },
] as const;

export interface BudgetTier {
  id: string;
  label: string;
  min: number;
  max: number | null;
}

export const BUDGET_TIERS: readonly BudgetTier[] = [
  { id: "under-1000", label: "Under ₹1,000", min: 0, max: 999 },
  { id: "1000-3000", label: "₹1,000–₹3,000", min: 1000, max: 3000 },
  { id: "3000-5000", label: "₹3,000–₹5,000", min: 3000, max: 5000 },
  { id: "5000-10000", label: "₹5,000–₹10,000", min: 5000, max: 10000 },
  { id: "above-10000", label: "Above ₹10,000", min: 10001, max: null },
] as const;

export const PREFERRED_COLORS = [
  { id: "black", label: "Black", swatch: "#1C1917" },
  { id: "white", label: "White", swatch: "#FAF8F5" },
  { id: "beige", label: "Beige", swatch: "#D6C7B2" },
  { id: "blue", label: "Blue", swatch: "#3B5978" },
  { id: "brown", label: "Brown", swatch: "#6F4E37" },
  { id: "neutral", label: "Neutral tones", swatch: "#9C948B" },
  { id: "any", label: "No preference", swatch: "transparent" },
] as const;

export type FashionCategory = (typeof FASHION_CATEGORIES)[number]["id"];
export type FashionStyle = (typeof FASHION_STYLES)[number]["id"];
export type Occasion = (typeof OCCASIONS)[number]["id"];
export type Season = (typeof SEASONS)[number]["id"];
export type PreferredColor = (typeof PREFERRED_COLORS)[number]["id"];
export type OutfitSortBy = "popular" | "newest" | "price-asc" | "price-desc";

export function getBudgetTierById(id: string): BudgetTier | undefined {
  return BUDGET_TIERS.find((tier) => tier.id === id);
}
