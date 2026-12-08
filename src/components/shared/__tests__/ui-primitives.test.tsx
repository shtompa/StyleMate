import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Pagination } from "@/components/shared/pagination";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { Dialog } from "@/components/ui/dialog";

describe("Shared UI primitives", () => {
  it("formats INR prices cleanly", () => {
    render(<PriceDisplay amount={11487} label="Estimated total" />);
    expect(screen.getByText(/₹11,487/)).toBeInTheDocument();
  });

  it("triggers retry callback from ErrorState", () => {
    const onRetry = vi.fn();
    render(<ErrorState message="Failed to load outfits" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("renders EmptyState with accessible action link", () => {
    render(
      <EmptyState
        title="No matches"
        description="Try clearing filters."
        actionHref="/explore"
        actionLabel="Browse all"
      />
    );
    expect(screen.getByRole("link", { name: /browse all/i })).toHaveAttribute("href", "/explore");
  });

  it("navigates pages via Pagination", () => {
    const onPageChange = vi.fn();
    render(<Pagination page={2} totalPages={4} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByRole("button", { name: /next/i }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("closes accessible Dialog on Escape and passes Axe audit", async () => {
    const onClose = vi.fn();
    const { container } = render(
      <Dialog open={true} onClose={onClose} title="Filter Outfits">
        <p>Filter options</p>
      </Dialog>
    );

    expect(screen.getByRole("dialog", { name: /filter outfits/i })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
