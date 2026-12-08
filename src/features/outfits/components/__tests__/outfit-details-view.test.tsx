import { render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { OutfitDetailsView } from "@/features/outfits/components/outfit-details-view";
import { MOCK_OUTFITS } from "@mocks/data/outfits";

describe("OutfitDetailsView", () => {
  it("renders outfit details, styling tips, product cards, and semantic cost breakdown table", async () => {
    const targetSlug = MOCK_OUTFITS[0].slug;
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    const { container } = render(
      <QueryClientProvider client={client}>
        <OutfitDetailsView slug={targetSlug} />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: MOCK_OUTFITS[0].name })).toBeInTheDocument();
    });

    expect(screen.getByRole("table", { name: /product breakdown/i })).toBeInTheDocument();
    const buyLinks = screen.getAllByRole("link", { name: /buy now/i });
    expect(buyLinks.length).toBeGreaterThan(0);
    expect(buyLinks[0]).toHaveAttribute("target", "_blank");
    expect(buyLinks[0]).toHaveAttribute("rel", expect.stringContaining("noopener"));

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
