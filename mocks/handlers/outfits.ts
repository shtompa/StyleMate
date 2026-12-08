import { http, HttpResponse } from "msw";
import { MOCK_OUTFITS } from "@mocks/data/outfits";
import { filterAndSortOutfits } from "@/features/outfits/utils/outfit-filters";
import { mapOutfitDtoToOutfit } from "@/features/outfits/services/outfit-mapper";
import { outfitQuerySchema } from "@/features/outfits/schemas/outfit-query.schema";
import type { OutfitDto } from "@/types/api";
import type { Outfit } from "@/types/domain";

export function toOutfitDto(outfit: Outfit): OutfitDto {
  return {
    id: outfit.id,
    slug: outfit.slug,
    name: outfit.name,
    description: outfit.description,
    category: outfit.category,
    styles: outfit.styles,
    occasions: outfit.occasions,
    seasons: outfit.seasons,
    colors: outfit.colors,
    image_url: outfit.imageUrl,
    estimated_price: outfit.estimatedPrice,
    products: outfit.products.map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.brand,
      category: p.category,
      price: p.price,
      currency: p.currency,
      image_url: p.imageUrl,
      product_url: p.productUrl,
    })),
    styling_tips: outfit.stylingTips,
    popularity: outfit.popularity,
    is_trending: outfit.isTrending,
    created_at: outfit.createdAt,
  };
}

export const outfitHandlers = [
  http.get("*/api/outfits", ({ request }) => {
    const url = new URL(request.url);
    const parsed = outfitQuerySchema.safeParse(Object.fromEntries(url.searchParams.entries()));
    if (!parsed.success) {
      return HttpResponse.json(
        { code: "VALIDATION_ERROR", message: "Invalid filter parameters", status: 400 },
        { status: 400 }
      );
    }

    const domainOutfits = MOCK_OUTFITS.map(mapOutfitDtoToOutfit);
    const paginated = filterAndSortOutfits(domainOutfits, parsed.data);

    return HttpResponse.json({
      data: {
        ...paginated,
        items: paginated.items.map(toOutfitDto),
      },
    });
  }),

  http.get("*/api/outfits/:slug", ({ params }) => {
    const slug = String(params.slug);
    const found = MOCK_OUTFITS.find((o) => o.slug === slug || o.id === slug);

    if (!found) {
      return HttpResponse.json(
        { code: "NOT_FOUND", message: "Outfit not found", status: 404 },
        { status: 404 }
      );
    }

    const similar = MOCK_OUTFITS.filter(
      (o) =>
        o.id !== found.id &&
        o.category === found.category &&
        (o.occasions.some((occ) => found.occasions.includes(occ)) ||
          o.styles.some((st) => found.styles.includes(st)))
    ).slice(0, 3);

    return HttpResponse.json({
      data: {
        outfit: found,
        similar_outfits: similar,
      },
    });
  }),

  http.get("*/api/categories", () => {
    const men = MOCK_OUTFITS.filter((o) => o.category === "men");
    const women = MOCK_OUTFITS.filter((o) => o.category === "women");

    return HttpResponse.json({
      data: [
        {
          id: "men",
          label: "Men",
          count: men.length,
          coverImageUrl: men[0]?.image_url ?? "/images/outfits/hero-editorial.jpg",
        },
        {
          id: "women",
          label: "Women",
          count: women.length,
          coverImageUrl: women[0]?.image_url ?? "/images/outfits/hero-editorial.jpg",
        },
      ],
    });
  }),
];
