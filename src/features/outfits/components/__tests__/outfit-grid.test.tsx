import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { OutfitGrid } from "@/features/outfits/components/outfit-grid";
import { MOCK_OUTFITS } from "@mocks/data/outfits";
import { mapOutfitDtoToOutfit } from "@/features/outfits/services/outfit-mapper";

const sampleOutfits = MOCK_OUTFITS.slice(0, 2).map(mapOutfitDtoToOutfit);

describe("OutfitGrid", () => {
  it("renders accessible loading skeleton state", () => {
    render(<OutfitGrid outfits={[]} isLoading={true} error={null} />);
    expect(screen.getByLabelText(/loading outfits/i)).toHaveAttribute("aria-busy", "true");
  });

  it("renders error feedback with retry button", () => {
    const onRetry = vi.fn();
    render(<OutfitGrid outfits={[]} isLoading={false} error="Network timeout" onRetry={onRetry} />);
    expect(screen.getByText(/network timeout/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument();
  });

  it("renders empty state when outfits array is empty", () => {
    render(<OutfitGrid outfits={[]} isLoading={false} error={null} />);
    expect(screen.getByText(/no outfits found/i)).toBeInTheDocument();
  });

  it("renders outfit cards linking to /outfits/[slug]", () => {
    render(<OutfitGrid outfits={sampleOutfits} isLoading={false} error={null} />);
    const link = screen.getByRole("link", { name: new RegExp(sampleOutfits[0].name, "i") });
    expect(link).toHaveAttribute("href", `/outfits/${sampleOutfits[0].slug}`);
  });
});
