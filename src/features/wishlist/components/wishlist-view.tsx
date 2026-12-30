"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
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

  const savedValue =
    activeTab === "outfit"
      ? outfitItems.reduce((sum, item) => sum + (item.outfit?.estimatedPrice ?? 0), 0)
      : productItems.reduce((sum, item) => sum + (item.product?.price ?? 0), 0);

  return (
    <PageContainer className="py-10 md:py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-medium text-[var(--accent)]">Saved collection</p>
          <h1 className="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--text-primary)] md:text-6xl">
            Your Curated Wishlist
          </h1>
        </div>

        {savedValue > 0 ? (
          <div className="w-fit rounded-full bg-[var(--bg-secondary)] px-5 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
            Saved value{" "}
            <PriceDisplay
              amount={savedValue}
              className="tabular-nums ml-1.5 text-sm font-semibold text-[var(--text-primary)]"
            />
          </div>
        ) : null}
      </div>

      {!isAuthenticated ? (
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-[20px] bg-[var(--bg-secondary)] p-5 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--text-primary)]">
            Saved locally on this device. Sign in to sync your saved outfits and pieces across
            devices.
          </p>
          <Link
            href="/login?redirect=/wishlist"
            className="w-fit shrink-0 whitespace-nowrap rounded-full bg-[var(--text-primary)] px-6 py-2.5 text-xs font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)]"
          >
            Sign in to sync
          </Link>
        </div>
      ) : null}

      {/* Animated Pill Tab Toggle */}
      <div className="mb-8">
        <div
          role="tablist"
          aria-label="Wishlist item types"
          className="inline-flex rounded-full bg-[var(--bg-secondary)] p-1"
        >
          {(
            [
              { id: "outfit", label: `Saved Outfits (${outfitItems.length})` },
              { id: "product", label: `Saved Products (${productItems.length})` },
            ] as const
          ).map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-xs font-medium transition-colors ${
                  selected
                    ? "text-[var(--bg-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="wishlist-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[var(--text-primary)]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {isLoading ? <OutfitGridSkeleton columns={4} /> : null}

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
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {outfitItems.map((item) => {
              const outfit = item.outfit!;
              return (
                <article key={item.id} className="group flex flex-col">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-media)] bg-[var(--bg-secondary)]">
                    <Link href={`/outfits/${outfit.slug}`} className="block h-full w-full">
                      <SafeImage
                        src={outfit.imageUrl}
                        alt={outfit.name}
                        width={600}
                        height={800}
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </Link>
                    <button
                      type="button"
                      aria-label={`Remove ${outfit.name}`}
                      onClick={() => removeByItem(item)}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--glass-light)] text-[var(--text-primary)] shadow-[var(--shadow-soft)] backdrop-blur-md transition-[background-color,color,box-shadow] hover:bg-[var(--accent)] hover:text-white hover:shadow-[var(--shadow-accent)]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
                    <h2 className="truncate text-[15px] font-medium text-[var(--text-primary)]">
                      <Link
                        href={`/outfits/${outfit.slug}`}
                        className="transition-colors hover:text-[var(--accent)]"
                      >
                        {outfit.name}
                      </Link>
                    </h2>
                    <PriceDisplay
                      amount={outfit.estimatedPrice}
                      className="tabular-nums shrink-0 text-sm font-medium text-[var(--text-primary)]"
                    />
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
                  className="flex flex-col rounded-[var(--radius-card)] bg-[var(--bg-elevated)] p-3.5 shadow-[var(--shadow-soft)]"
                >
                  <div className="mb-3.5 aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[var(--bg-secondary)]">
                    <SafeImage
                      src={product.imageUrl}
                      alt={product.name}
                      fallbackSrc="/images/products/topwear.jpg"
                      width={480}
                      height={360}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="text-[11px] font-medium text-[var(--text-tertiary)]">
                    {product.brand}
                  </span>
                  <h2 className="text-[15px] font-medium text-[var(--text-primary)]">
                    {product.name}
                  </h2>
                  <PriceDisplay
                    amount={product.price}
                    className="tabular-nums mt-1 mb-4 text-sm font-semibold"
                  />
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <a
                      href={product.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)]"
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
