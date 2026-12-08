import { fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, describe, expect, it } from "vitest";
import { useWishlistStore } from "@/features/wishlist/stores/wishlist-store";
import { WishlistView } from "@/features/wishlist/components/wishlist-view";
import { MOCK_OUTFITS } from "@mocks/data/outfits";
import { mapOutfitDtoToOutfit } from "@/features/outfits/services/outfit-mapper";

const sampleOutfit = mapOutfitDtoToOutfit(MOCK_OUTFITS[0]);

describe("Wishlist feature", () => {
  beforeEach(() => {
    useWishlistStore.getState().clearGuestWishlist();
  });

  it("prevents duplicate wishlist entries in guest store", () => {
    const store = useWishlistStore.getState();
    store.addGuestItem({ itemId: sampleOutfit.id, itemType: "outfit", outfit: sampleOutfit });
    store.addGuestItem({ itemId: sampleOutfit.id, itemType: "outfit", outfit: sampleOutfit });

    expect(useWishlistStore.getState().items).toHaveLength(1);
  });

  it("renders guest saved outfits, sign-in sync prompt, and removes items cleanly", async () => {
    useWishlistStore.getState().addGuestItem({
      itemId: sampleOutfit.id,
      itemType: "outfit",
      outfit: sampleOutfit,
    });

    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <WishlistView />
      </QueryClientProvider>
    );

    expect(await screen.findByText(sampleOutfit.name)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /sign in to sync/i })).toHaveAttribute(
      "href",
      "/login?redirect=/wishlist"
    );

    fireEvent.click(
      screen.getByRole("button", { name: new RegExp(`remove ${sampleOutfit.name}`, "i") })
    );
    expect(screen.getByText(/your wishlist is empty/i)).toBeInTheDocument();
  });
});
