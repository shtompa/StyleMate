import { http, HttpResponse } from "msw";
import { MOCK_OUTFITS } from "@mocks/data/outfits";
import { MOCK_PRODUCTS } from "@mocks/data/products";
import type { WishlistItemDto } from "@/types/api";
import { getAuthenticatedUserFromRequest } from "./auth";

let wishlistStore: Record<string, WishlistItemDto[]> = {};

export function resetWishlistStore() {
  wishlistStore = {};
}

function hydrateWishlistItem(
  itemId: string,
  itemType: "outfit" | "product"
): Omit<WishlistItemDto, "id" | "created_at"> {
  if (itemType === "outfit") {
    const outfit = MOCK_OUTFITS.find((o) => o.id === itemId);
    return { item_id: itemId, item_type: "outfit", outfit };
  }
  const product = MOCK_PRODUCTS[itemId];
  return { item_id: itemId, item_type: "product", product };
}

export const wishlistHandlers = [
  http.get("*/api/wishlist", ({ request }) => {
    const user = getAuthenticatedUserFromRequest(request);
    if (!user) {
      return HttpResponse.json(
        { code: "UNAUTHORIZED", message: "Sign in to access your synced wishlist.", status: 401 },
        { status: 401 }
      );
    }

    return HttpResponse.json({ data: wishlistStore[user.id] ?? [] });
  }),

  http.post("*/api/wishlist", async ({ request }) => {
    const user = getAuthenticatedUserFromRequest(request);
    if (!user) {
      return HttpResponse.json(
        { code: "UNAUTHORIZED", message: "Sign in to save items to your account.", status: 401 },
        { status: 401 }
      );
    }

    const body = (await request.json()) as { itemId: string; itemType: "outfit" | "product" };
    const existing = wishlistStore[user.id] ?? [];
    const duplicate = existing.find(
      (i) => i.item_id === body.itemId && i.item_type === body.itemType
    );

    if (duplicate) {
      return HttpResponse.json({ data: duplicate });
    }

    const created: WishlistItemDto = {
      id: `wl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      created_at: new Date().toISOString(),
      ...hydrateWishlistItem(body.itemId, body.itemType),
    };

    wishlistStore[user.id] = [created, ...existing];
    return HttpResponse.json({ data: created }, { status: 201 });
  }),

  http.post("*/api/wishlist/merge", async ({ request }) => {
    const user = getAuthenticatedUserFromRequest(request);
    if (!user) {
      return HttpResponse.json(
        { code: "UNAUTHORIZED", message: "Authentication required.", status: 401 },
        { status: 401 }
      );
    }

    const body = (await request.json()) as {
      items: Array<{ itemId: string; itemType: "outfit" | "product" }>;
    };
    const current = [...(wishlistStore[user.id] ?? [])];

    for (const item of body.items) {
      const exists = current.some(
        (entry) => entry.item_id === item.itemId && entry.item_type === item.itemType
      );
      if (!exists) {
        current.unshift({
          id: `wl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          created_at: new Date().toISOString(),
          ...hydrateWishlistItem(item.itemId, item.itemType),
        });
      }
    }

    wishlistStore[user.id] = current;
    return HttpResponse.json({ data: current });
  }),

  http.delete("*/api/wishlist/:id", ({ request, params }) => {
    const user = getAuthenticatedUserFromRequest(request);
    if (!user) {
      return HttpResponse.json(
        { code: "UNAUTHORIZED", message: "Authentication required.", status: 401 },
        { status: 401 }
      );
    }

    const id = String(params.id);
    const current = wishlistStore[user.id] ?? [];
    wishlistStore[user.id] = current.filter((item) => item.id !== id && item.item_id !== id);
    return HttpResponse.json({ data: { deleted: true } });
  }),
];
