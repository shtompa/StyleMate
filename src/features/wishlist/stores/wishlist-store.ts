import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Outfit, OutfitProduct, WishlistItem } from "@/types/domain";

interface AddGuestWishlistPayload {
  itemId: string;
  itemType: "outfit" | "product";
  outfit?: Outfit;
  product?: OutfitProduct;
}

interface WishlistStoreState {
  items: WishlistItem[];
  addGuestItem: (payload: AddGuestWishlistPayload) => void;
  removeGuestItem: (itemId: string, itemType: "outfit" | "product") => void;
  hasGuestItem: (itemId: string, itemType: "outfit" | "product") => boolean;
  clearGuestWishlist: () => void;
}

export const useWishlistStore = create<WishlistStoreState>()(
  persist(
    (set, get) => ({
      items: [],
      addGuestItem: (payload) =>
        set((state) => {
          const exists = state.items.some(
            (item) => item.itemId === payload.itemId && item.itemType === payload.itemType
          );
          if (exists) return state;

          const newItem: WishlistItem = {
            id: `guest-${payload.itemType}-${payload.itemId}`,
            itemId: payload.itemId,
            itemType: payload.itemType,
            createdAt: new Date().toISOString(),
            outfit: payload.outfit,
            product: payload.product,
          };

          return { items: [newItem, ...state.items] };
        }),
      removeGuestItem: (itemId, itemType) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.itemId === itemId && item.itemType === itemType)
          ),
        })),
      hasGuestItem: (itemId, itemType) =>
        get().items.some((item) => item.itemId === itemId && item.itemType === itemType),
      clearGuestWishlist: () => set({ items: [] }),
    }),
    {
      name: "stylemate-guest-wishlist",
      skipHydration: true,
    }
  )
);
