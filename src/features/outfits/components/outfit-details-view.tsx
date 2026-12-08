"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { SafeImage } from "@/components/shared/safe-image";
import { FASHION_STYLES, OCCASIONS, SEASONS } from "@/config/taxonomy";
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

  if (isLoading) {
    return (
      <PageContainer className="py-12">
        <p className="sr-only" role="status">
          Loading outfit details
        </p>
        <div aria-busy="true" className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Skeleton className="aspect-[3/4] w-full border border-[var(--border)] lg:col-span-5" />
          <div className="space-y-4 lg:col-span-7">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-48 w-full" />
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

  return (
    <PageContainer className="py-10 md:py-14">
      <div className="mb-8">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Explore
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-10 border-b border-[var(--border)] pb-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
            <SafeImage
              src={outfit.imageUrl}
              alt={outfit.name}
              width={600}
              height={800}
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{outfit.category}</Badge>
            {styleLabels.map((label) => (
              <Badge key={label}>{label}</Badge>
            ))}
          </div>

          <h1 className="font-serif text-4xl font-medium leading-tight text-[var(--text-primary)] md:text-5xl">
            {outfit.name}
          </h1>

          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            {outfit.description}
          </p>

          <div>
            <WishlistButton
              itemId={outfit.id}
              itemType="outfit"
              itemLabel={outfit.name}
              outfit={outfit}
              variant="button"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 border-y border-[var(--border)] py-4 sm:grid-cols-3">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                Occasions
              </span>
              <span className="mt-1 block text-sm font-medium text-[var(--text-primary)]">
                {occasionLabels.join(", ")}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                Seasons
              </span>
              <span className="mt-1 block text-sm font-medium text-[var(--text-primary)]">
                {seasonLabels.join(", ")}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                Estimated Cost
              </span>
              <PriceDisplay amount={outfit.estimatedPrice} className="mt-1 text-lg" />
            </div>
          </div>

          <div className="border border-[var(--border)] bg-[var(--bg-secondary)] p-6">
            <h2 className="mb-3 font-serif text-2xl font-medium text-[var(--text-primary)]">
              Styling Tips
            </h2>
            <ol className="space-y-2.5 text-sm text-[var(--text-primary)]">
              {outfit.stylingTips.map((tip, index) => (
                <li
                  key={tip}
                  className="flex gap-3 border-b border-[var(--border)] pb-2.5 last:border-b-0 last:pb-0"
                >
                  <span className="font-serif text-base font-semibold text-[var(--accent)]">
                    0{index + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border)] py-14">
        <div className="mb-8">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
            Shop The Formula
          </p>
          <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
            Individual Product Breakdown
          </h2>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {outfit.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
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
        <section className="pt-14">
          <div className="mb-8">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              More Inspiration
            </p>
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
              Similar Outfits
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
