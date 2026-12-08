import Link from "next/link";
import type { ReactNode } from "react";
import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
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
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between bg-[#121110]/85 px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-obsidian)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span>{outfit.products.length} Pieces</span>
            <span className="text-[var(--accent-obsidian)]">View Formula</span>
          </div>
        </Link>

        {onQuickView ? (
          <button
            type="button"
            onClick={() => onQuickView(outfit)}
            className="absolute right-3 top-3 inline-flex items-center gap-1.5 border border-[var(--border-obsidian)] bg-[#121110]/90 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-obsidian)] opacity-90 transition-all duration-200 hover:border-[var(--accent-obsidian)] hover:opacity-100 focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
          >
            <Eye className="h-3.5 w-3.5 text-[var(--accent-obsidian)]" aria-hidden="true" />
            <span>Quick View</span>
            <span className="sr-only"> {outfit.name}</span>
          </button>
        ) : null}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {primaryStyle ? <Badge>{primaryStyle}</Badge> : null}
            {badgeSlot}
          </div>

          <h3 className="font-serif text-xl font-semibold leading-snug text-[var(--text-primary)]">
            <Link
              href={`/outfits/${outfit.slug}`}
              className="transition-colors hover:text-[var(--accent)]"
            >
              {outfit.name}
            </Link>
          </h3>

          <p className="text-xs text-[var(--text-secondary)]">{occasionLabels.join(" · ")}</p>

          <div className="pt-0.5 text-sm">
            <PriceDisplay amount={outfit.estimatedPrice} />
          </div>
        </div>

        {wishlistSlot ? <div className="shrink-0">{wishlistSlot}</div> : null}
      </div>
    </article>
  );
}
