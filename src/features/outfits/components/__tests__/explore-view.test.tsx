import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import { ExploreView } from "@/features/outfits/components/explore-view";

const replaceMock = vi.fn();
const currentParams = new URLSearchParams("");

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock }),
  usePathname: () => "/explore",
  useSearchParams: () => currentParams,
}));

function renderExplore() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <ExploreView />
    </QueryClientProvider>
  );
}

describe("ExploreView", () => {
  it("loads outfits from MSW and updates URL params when selecting a category filter", async () => {
    renderExplore();

    await waitFor(() => {
      expect(screen.getAllByRole("article").length).toBeGreaterThan(0);
    });

    fireEvent.click(screen.getByRole("button", { name: /^men$/i }));

    expect(replaceMock).toHaveBeenCalledWith(
      expect.stringContaining("category=men"),
      expect.objectContaining({ scroll: false })
    );
  });

  it("filters results when typing in the search bar without losing focus", async () => {
    renderExplore();
    const searchInput = screen.getByRole("searchbox", { name: /search outfits/i });
    searchInput.focus();
    fireEvent.change(searchInput, { target: { value: "linen" } });

    await waitFor(() => {
      expect(replaceMock).toHaveBeenCalledWith(
        expect.stringContaining("q=linen"),
        expect.anything()
      );
    });
    expect(searchInput).toHaveFocus();
  });
});
