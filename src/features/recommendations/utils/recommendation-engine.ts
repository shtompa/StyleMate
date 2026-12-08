import type {
  Outfit,
  RecommendationResult,
  RecommendedOutfit,
  UserPreferences,
} from "@/types/domain";

function scoreOutfitForPreferences(
  outfit: Outfit,
  preferences: UserPreferences
): { score: number; matchedCriteria: string[]; hasStrongMatch: boolean } {
  let score = 0;
  const matchedCriteria: string[] = [];

  if (outfit.category === preferences.category) {
    score += 30;
    matchedCriteria.push(`Category: ${preferences.category}`);
  }

  const matchedStyles = outfit.styles.filter((s) => preferences.styles.includes(s));
  if (matchedStyles.length > 0) {
    score += 25 + Math.min(matchedStyles.length - 1, 2) * 5;
    matchedCriteria.push(`Style: ${matchedStyles.join(", ")}`);
  }

  const matchedOccasions = outfit.occasions.filter((o) => preferences.occasions.includes(o));
  if (matchedOccasions.length > 0) {
    score += 20 + Math.min(matchedOccasions.length - 1, 2) * 5;
    matchedCriteria.push(`Occasion: ${matchedOccasions.join(", ")}`);
  }

  const { min, max } = preferences.budget;
  const inBudget = outfit.estimatedPrice >= min && (max === null || outfit.estimatedPrice <= max);
  if (inBudget) {
    score += 15;
    matchedCriteria.push("Within budget");
  }

  const wantsAnyColor = preferences.preferredColors.includes("any");
  const matchedColors = outfit.colors.filter((c) => preferences.preferredColors.includes(c));
  if (wantsAnyColor || matchedColors.length > 0) {
    score += 10;
    if (matchedColors.length > 0) {
      matchedCriteria.push(`Colours: ${matchedColors.join(", ")}`);
    }
  }

  const hasStrongMatch =
    outfit.category === preferences.category &&
    matchedStyles.length > 0 &&
    matchedOccasions.length > 0 &&
    inBudget;

  return { score: Math.min(100, score), matchedCriteria, hasStrongMatch };
}

export function generateRecommendations(
  outfits: Outfit[],
  preferences: UserPreferences
): RecommendationResult {
  const categoryPool = outfits.filter((o) => o.category === preferences.category);
  const evaluationPool = categoryPool.length > 0 ? categoryPool : outfits;

  const scored = evaluationPool
    .map((outfit) => {
      const { score, matchedCriteria, hasStrongMatch } = scoreOutfitForPreferences(
        outfit,
        preferences
      );
      return { outfit, matchScore: score, matchedCriteria, hasStrongMatch };
    })
    .sort((a, b) => b.matchScore - a.matchScore || b.outfit.popularity - a.outfit.popularity);

  const exactItems: RecommendedOutfit[] = scored
    .filter((entry) => entry.hasStrongMatch)
    .map(({ outfit, matchScore, matchedCriteria }) => ({
      outfit,
      matchScore,
      matchedCriteria,
    }));

  if (exactItems.length > 0) {
    return {
      exactMatches: true,
      items: exactItems,
    };
  }

  return {
    exactMatches: false,
    fallbackReason:
      "No outfits matched every preference simultaneously, so we curated the closest alternatives in your category and style direction.",
    items: scored.slice(0, 6).map(({ outfit, matchScore, matchedCriteria }) => ({
      outfit,
      matchScore,
      matchedCriteria,
    })),
  };
}
