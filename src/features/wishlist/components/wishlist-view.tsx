"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Trash2 } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PriceDisplay } from "@/components/shared/price-display";
import { SafeImage } from "@/components/shared/safe-image";
import { OutfitGridSkeleton } from "@/features/outfits/components/outfit-grid";
import { useWishlist } from "@/features/wishlist/hooks/use-wishlist";

export function WishlistView() {
  const [activeTab, setActiveTab] = useState<"outfit" | "product">("outfit");
  const { items, isAuthenticated, isLoading, error, refetch, removeByItem } = useWishlist();

  const outfitItems = items.filter((item) => item.itemType === "outfit" && item.outfit);
  const productItems = items.filter((item) => item.itemType === "product" && item.product);

  return (
    <PageContainer className="py-10 md:py-14">
      <div className="mb-8 border-b border-[var(--border)] pb-6">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
          Saved Collection
        </p>
        <h1 className="font-serif text-4xl font-medium text-[var(--text-primary)]">
          Your Curated Wishlist
        </h1>
      </div>

      {!isAuthenticated ? (
        <div className="mb-8 flex flex-col justify-between gap-4 border border-[var(--border)] bg-[var(--bg-secondary)] p-5 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--text-primary)]">
            Saved locally on this device. Sign in to sync your saved outfits and products to your
            account.
          </p>
          <Link
            href="/login?redirect=/wishlist"
            className="w-fit shrink-0 border border-[var(--text-primary)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
          >
            Sign in to sync
          </Link>
        </div>
      ) : null}

      <div
        role="tablist"
        aria-label="Wishlist item types"
        className="mb-8 flex gap-6 border-b border-[var(--border)]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "outfit"}
          onClick={() => setActiveTab("outfit")}
          className={`border-b-2 pb-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
            activeTab === "outfit"
              ? "border-[var(--accent)] text-[var(--accent)]"
              : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          Saved Outfits ({outfitItems.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "product"}
          onClick={() => setActiveTab("product")}
          className={`border-b-2 pb-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
            activeTab === "product"
              ? "border-[var(--accent)] text-[var(--accent)]"
              : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          Saved Products ({productItems.length})
        </button>
      </div>

      {isLoading ? <OutfitGridSkeleton /> : null}

      {!isLoading && error ? <ErrorState message={error} onRetry={() => void refetch()} /> : null}

      {!isLoading && !error && activeTab === "outfit" ? (
        outfitItems.length === 0 ? (
          <EmptyState
            title="Your wishlist is empty"
            description="Explore curated outfits and save your favourite combinations here."
            actionHref="/explore"
            actionLabel="Explore Outfits"
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {outfitItems.map((item) => {
              const outfit = item.outfit!;
              return (
                <article
                  key={item.id}
                  className="flex flex-col border border-[var(--border)] bg-[var(--bg-primary)] p-4"
                >
                  <div className="mb-4 aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
                    <SafeImage
                      src={outfit.imageUrl}
                      alt={outfit.name}
                      width={600}
                      height={800}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                    <Link href={`/outfits/${outfit.slug}`} className="hover:text-[var(--accent)]">
                      {outfit.name}
                    </Link>
                  </h2>
                  <div className="mt-1 mb-4">
                    <PriceDisplay amount={outfit.estimatedPrice} className="text-sm" />
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                    <Link
                      href={`/outfits/${outfit.slug}`}
                      className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      View Outfit
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Remove ${outfit.name}`}
                      onClick={() => removeByItem(item)}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      Remove
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : null}

      {!isLoading && !error && activeTab === "product" ? (
        productItems.length === 0 ? (
          <EmptyState
            title="No saved products yet"
            description="Open any outfit breakdown to save individual garments and accessories."
            actionHref="/explore"
            actionLabel="Explore Outfits"
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {productItems.map((item) => {
              const product = item.product!;
              return (
                <article
                  key={item.id}
                  className="flex flex-col border border-[var(--border)] bg-[var(--bg-primary)] p-4"
                >
                  <div className="mb-4 aspect-square w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
                    <SafeImage
                      src={product.imageUrl}
                      alt={product.name}
                      fallbackSrc="/images/products/product-card.svg"
                      width={400}
                      height={400}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                    {product.brand}
                  </span>
                  <h2 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                    {product.name}
                  </h2>
                  <PriceDisplay amount={product.price} className="mt-1 mb-4 text-sm" />
                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                    <a
                      href={product.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent)]"
                    >
                      Buy Now
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => removeByItem(item)}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      Remove
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : null}
    </PageContainer>
  );
}
