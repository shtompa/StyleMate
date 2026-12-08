import { outfitHandlers } from "./outfits";
import { recommendationHandlers } from "./recommendations";
import { wishlistHandlers, resetWishlistStore } from "./wishlist";
import { authHandlers, resetAuthStore } from "./auth";

export const handlers = [
  ...outfitHandlers,
  ...recommendationHandlers,
  ...wishlistHandlers,
  ...authHandlers,
];

export function resetMockStores() {
  resetAuthStore();
  resetWishlistStore();
}
