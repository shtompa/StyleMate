import Link from "next/link";
import type { ReactNode } from "react";
import { Eye } from "lucide-react";
import { PriceDisplay } from "@/components/shared/price-display";
import { SafeImage } from "@/components/shared/safe-image";
import { FASHION_STYLES, OCCASIONS } from "@/config/taxonomy";
import type { Outfit } from "@/types/domain";

interface OutfitCardProps {
  outfit: Outfit;
  wishlistSlot?: ReactNode;
  badgeSlot?: ReactNode;
  priority?: boolean;
  onQuickView?: (outfit: Outfit) => void;
}

export function OutfitCard({
  outfit,
  wishlistSlot,
  badgeSlot,
  priority = false,
  onQuickView,
}: OutfitCardProps) {
  const primaryStyle =
    FASHION_STYLES.find((s) => s.id === outfit.styles[0])?.label ?? outfit.styles[0];
  const occasionLabels = outfit.occasions
    .slice(0, 2)
    .map((id) => OCCASIONS.find((o) => o.id === id)?.label ?? id);

  return (
    <article className="group flex flex-col">
      <div className="fade-group relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-media)] bg-[var(--bg-secondary)]">
        <Link
          href={`/outfits/${outfit.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block h-full w-full"
        >
          <SafeImage
            src={outfit.imageUrl}
            alt=""
            width={600}
            height={800}
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between rounded-full bg-[var(--overlay-pill)] px-4 py-2 text-xs font-medium text-[var(--text-obsidian)] opacity-0 backdrop-blur-md transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="tabular-nums">{outfit.products.length} pieces</span>
            <span className="text-[var(--accent-obsidian)]">View look →</span>
          </div>
        </Link>

        {/* Top-left floating match/style pill */}
        {badgeSlot ? (
          <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
            {badgeSlot}
          </div>
        ) : null}

        {/* Top-right floating wishlist + quick view */}
        <div className="absolute right-3 top-3 flex items-center gap-1.5">
          {onQuickView ? (
            <button
              type="button"
              onClick={() => onQuickView(outfit)}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--glass-light)] px-3 text-xs font-medium text-[var(--text-primary)] opacity-90 shadow-[var(--shadow-soft)] backdrop-blur-md transition-[background-color,opacity] duration-200 hover:bg-[var(--bg-elevated)] sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 focus-visible:opacity-100"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Quick View</span>
              <span className="sr-only"> {outfit.name}</span>
            </button>
          ) : null}
          {wishlistSlot ? (
            <div className="rounded-full bg-[var(--glass-light)] shadow-[var(--shadow-soft)] backdrop-blur-md">
              {wishlistSlot}
            </div>
          ) : null}
        </div>
      </div>

      {/* Ultra-clean frameless editorial caption */}
      <div className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0 space-y-0.5">
          <h3 className="truncate text-[15px] font-medium tracking-[-0.01em] text-[var(--text-primary)]">
            <Link
              href={`/outfits/${outfit.slug}`}
              className="transition-colors hover:text-[var(--accent)]"
            >
              {outfit.name}
            </Link>
          </h3>
          <p className="truncate text-xs font-medium text-[var(--text-secondary)]">
            {[primaryStyle, ...occasionLabels].filter(Boolean).join(" · ")}
          </p>
        </div>

        <PriceDisplay
          amount={outfit.estimatedPrice}
          className="tabular-nums shrink-0 text-[14px] font-medium text-[var(--text-primary)]"
        />
      </div>
    </article>
  );
}
