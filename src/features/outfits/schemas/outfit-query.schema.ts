import { z } from "zod";

export const outfitQuerySchema = z.object({
  q: z.string().trim().optional(),
  category: z.enum(["men", "women"]).optional(),
  style: z
    .enum([
      "casual",
      "smart-casual",
      "formal",
      "streetwear",
      "minimalist",
      "old-money",
      "traditional",
    ])
    .optional(),
  occasion: z.enum(["everyday", "office", "date-night", "party", "wedding", "travel"]).optional(),
  season: z.enum(["summer", "winter", "monsoon", "all-season"]).optional(),
  minBudget: z.coerce.number().min(0).optional(),
  maxBudget: z.coerce.number().min(0).optional(),
  sortBy: z.enum(["popular", "newest", "price-asc", "price-desc"]).default("popular"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(9),
});
