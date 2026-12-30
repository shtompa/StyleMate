"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Share2 } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { SafeImage } from "@/components/shared/safe-image";
import { FASHION_STYLES, OCCASIONS, PREFERRED_COLORS, SEASONS } from "@/config/taxonomy";
import { useOutfitDetails } from "@/features/outfits/hooks/use-outfit-details";
import { OutfitGrid } from "@/features/outfits/components/outfit-grid";
import { ProductBreakdownTable } from "@/features/products/components/product-breakdown-table";
import { ProductCard } from "@/features/products/components/product-card";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";

interface OutfitDetailsViewProps {
  slug: string;
}

export function OutfitDetailsView({ slug }: OutfitDetailsViewProps) {
  const { data, isLoading, error, refetch } = useOutfitDetails(slug);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <PageContainer className="py-12">
        <p className="sr-only" role="status">
          Loading outfit details
        </p>
        <div aria-busy="true" className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Skeleton className="aspect-[3/4] w-full rounded-[24px] lg:col-span-5" />
          <div className="space-y-4 lg:col-span-7">
            <Skeleton className="h-6 w-32 rounded-full" />
            <Skeleton className="h-14 w-3/4 rounded-full" />
            <Skeleton className="h-24 w-full rounded-[18px]" />
            <Skeleton className="h-56 w-full rounded-[18px]" />
          </div>
        </div>
      </PageContainer>
    );
  }

  if (error || !data) {
    return (
      <PageContainer className="py-16">
        <ErrorState
          title="Outfit unavailable"
          message={error?.message ?? "We could not find the requested outfit."}
          onRetry={() => void refetch()}
        />
      </PageContainer>
    );
  }

  const { outfit, similarOutfits } = data;

  const styleLabels = outfit.styles.map(
    (id) => FASHION_STYLES.find((item) => item.id === id)?.label ?? id
  );
  const occasionLabels = outfit.occasions.map(
    (id) => OCCASIONS.find((item) => item.id === id)?.label ?? id
  );
  const seasonLabels = outfit.seasons.map(
    (id) => SEASONS.find((item) => item.id === id)?.label ?? id
  );
  const paletteSwatches = outfit.colors
    .map((id) => PREFERRED_COLORS.find((c) => c.id === id))
    .filter((item): item is (typeof PREFERRED_COLORS)[number] => Boolean(item));

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  return (
    <PageContainer className="py-8 md:py-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/explore"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Explore
        </Link>

        <button
          type="button"
          onClick={() => void handleCopyLink()}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--border-strong)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              Link copied
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              Share look
            </>
          )}
        </button>
      </div>

      {/* Sticky Editorial Split */}
      <section className="grid grid-cols-1 items-start gap-10 pb-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-[var(--bg-secondary)] shadow-[var(--shadow-float)]">
            <SafeImage
              src={outfit.imageUrl}
              alt={outfit.name}
              width={864}
              height={1152}
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-full bg-[var(--overlay-pill)] px-4 py-2 text-xs font-medium text-[var(--text-obsidian)] backdrop-blur-md">
              <span>{outfit.products.length} curated pieces</span>
              <span className="tabular-nums font-medium text-[var(--accent-obsidian)]">
                ₹{outfit.estimatedPrice.toLocaleString("en-IN")} total
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-8 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" className="capitalize">
                {outfit.category}
              </Badge>
              {styleLabels.map((label) => (
                <Badge key={label}>{label}</Badge>
              ))}
            </div>

            <h1 className="font-serif text-4xl font-normal leading-[1.02] tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl md:text-6xl">
              {outfit.name}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              {outfit.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <WishlistButton
                itemId={outfit.id}
                itemType="outfit"
                itemLabel={outfit.name}
                outfit={outfit}
                variant="button"
              />
              {paletteSwatches.length > 0 ? (
                <div className="flex items-center gap-2 rounded-full bg-[var(--bg-secondary)] px-4 py-2.5">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">Palette</span>
                  <div className="flex items-center gap-1.5">
                    {paletteSwatches.map((swatch) => (
                      <span
                        key={swatch.id}
                        title={swatch.label}
                        style={{ backgroundColor: swatch.swatch }}
                        className="h-4 w-4 rounded-full ring-1 ring-[var(--border-strong)]"
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Clean Tonal Metadata Strip */}
          <div className="grid grid-cols-1 gap-6 rounded-[20px] bg-[var(--bg-secondary)]/70 p-6 sm:grid-cols-3">
            <div>
              <span className="block text-xs font-medium text-[var(--text-tertiary)]">
                Occasions
              </span>
              <span className="mt-1 block text-sm font-medium text-[var(--text-primary)]">
                {occasionLabels.join(" · ")}
              </span>
            </div>
            <div>
              <span className="block text-xs font-medium text-[var(--text-tertiary)]">Seasons</span>
              <span className="mt-1 block text-sm font-medium text-[var(--text-primary)]">
                {seasonLabels.join(" · ")}
              </span>
            </div>
            <div>
              <span className="block text-xs font-medium text-[var(--text-tertiary)]">
                Estimated Cost
              </span>
              <PriceDisplay
                amount={outfit.estimatedPrice}
                className="tabular-nums mt-0.5 block font-serif text-2xl text-[var(--text-primary)]"
              />
            </div>
          </div>

          {/* Styling Tips */}
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--text-primary)]">
              How to wear it
            </h2>
            <ol className="divide-y divide-[var(--border)] rounded-[20px] bg-[var(--bg-elevated)] px-6 shadow-[var(--shadow-soft)]">
              {outfit.stylingTips.map((tip, index) => (
                <li key={tip} className="flex gap-4 py-4 text-sm leading-relaxed">
                  <span className="tabular-nums font-serif text-xl text-[var(--accent)]">
                    0{index + 1}
                  </span>
                  <span className="pt-0.5 text-[var(--text-primary)]">{tip}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Shop The Formula */}
      <section className="border-t border-[var(--border)] py-16 md:py-20">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 text-xs font-medium text-[var(--accent)]">Shop the formula</p>
            <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--text-primary)] md:text-5xl">
              Individual pieces
            </h2>
          </div>
          <p className="text-xs font-medium text-[var(--text-tertiary)]">
            Direct links open brand stores safely
          </p>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {outfit.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isHighlighted={activeProductId === product.id}
              onHover={() => setActiveProductId(product.id)}
              wishlistSlot={
                <WishlistButton
                  itemId={product.id}
                  itemType="product"
                  itemLabel={product.name}
                  product={product}
                />
              }
            />
          ))}
        </div>

        <ProductBreakdownTable products={outfit.products} estimatedTotal={outfit.estimatedPrice} />
      </section>

      {similarOutfits.length > 0 ? (
        <section className="border-t border-[var(--border)] pt-16 md:pt-20">
          <div className="mb-8">
            <p className="mb-1.5 text-xs font-medium text-[var(--accent)]">More inspiration</p>
            <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--text-primary)] md:text-4xl">
              Similar outfits
            </h2>
          </div>
          <OutfitGrid
            outfits={similarOutfits}
            isLoading={false}
            error={null}
            renderWishlistAction={(item) => (
              <WishlistButton
                itemId={item.id}
                itemType="outfit"
                itemLabel={item.name}
                outfit={item}
              />
            )}
          />
        </section>
      ) : null}
    </PageContainer>
  );
}
