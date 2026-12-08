import { describe, expect, it } from "vitest";
import {
  mapOutfitDtoToOutfit,
  mapPaginatedOutfitsDto,
} from "@/features/outfits/services/outfit-mapper";
import type { OutfitDto, PaginatedResponse } from "@/types/api";

const sampleDto: OutfitDto = {
  id: "outfit-1",
  slug: "linen-summer-tailoring",
  name: "Linen Summer Tailoring",
  description: "Breathable coastal smart casual layering.",
  category: "men",
  styles: ["smart-casual", "old-money"],
  occasions: ["date-night", "travel"],
  seasons: ["summer", "all-season"],
  colors: ["beige", "white"],
  image_url: "/images/outfits/linen-summer-tailoring.svg",
  estimated_price: 8990,
  products: [
    {
      id: "prod-1",
      name: "Relaxed Linen Shirt",
      brand: "Zara",
      category: "Topwear",
      price: 2990,
      currency: "INR",
      image_url: "/images/products/product-card.svg",
      product_url: "https://www.zara.com/in/",
    },
  ],
  styling_tips: ["Roll cuffs twice for an effortless silhouette."],
  popularity: 95,
  is_trending: true,
  created_at: "2026-11-15T10:00:00.000Z",
};

describe("outfit-mapper", () => {
  it("normalizes snake_case OutfitDto into camelCase Outfit domain model", () => {
    const mapped = mapOutfitDtoToOutfit(sampleDto);

    expect(mapped.imageUrl).toBe("/images/outfits/linen-summer-tailoring.svg");
    expect(mapped.estimatedPrice).toBe(8990);
    expect(mapped.stylingTips).toEqual(["Roll cuffs twice for an effortless silhouette."]);
    expect(mapped.isTrending).toBe(true);
    expect(mapped.createdAt).toBe("2026-11-15T10:00:00.000Z");
    expect(mapped.products[0].productUrl).toBe("https://www.zara.com/in/");
  });

  it("maps paginated DTO envelope cleanly", () => {
    const dtoPage: PaginatedResponse<OutfitDto> = {
      items: [sampleDto],
      total: 1,
      page: 1,
      limit: 9,
      totalPages: 1,
    };

    const mapped = mapPaginatedOutfitsDto(dtoPage);
    expect(mapped.total).toBe(1);
    expect(mapped.items[0].slug).toBe("linen-summer-tailoring");
  });
});
