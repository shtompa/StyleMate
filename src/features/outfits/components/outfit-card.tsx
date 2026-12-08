import Link from "next/link";
import type { ReactNode } from "react";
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
}

export function OutfitCard({ outfit, wishlistSlot, badgeSlot, priority = false }: OutfitCardProps) {
  const primaryStyle =
    FASHION_STYLES.find((s) => s.id === outfit.styles[0])?.label ?? outfit.styles[0];
  const occasionLabels = outfit.occasions
    .slice(0, 2)
    .map((id) => OCCASIONS.find((o) => o.id === id)?.label ?? id);

  return (
    <article className="group flex flex-col">
      <Link
        href={`/outfits/${outfit.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="block aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]"
      >
        <SafeImage
          src={outfit.imageUrl}
          alt=""
          width={600}
          height={800}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>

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
