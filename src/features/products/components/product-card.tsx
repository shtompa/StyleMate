import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/shared/price-display";
import { SafeImage } from "@/components/shared/safe-image";
import type { OutfitProduct } from "@/types/domain";

interface ProductCardProps {
  product: OutfitProduct;
  wishlistSlot?: ReactNode;
}

export function ProductCard({ product, wishlistSlot }: ProductCardProps) {
  return (
    <article className="flex flex-col border border-[var(--border)] bg-[var(--bg-primary)] p-4">
      <div className="mb-4 aspect-square w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
        <SafeImage
          src={product.imageUrl}
          alt={product.name}
          fallbackSrc="/images/products/product-card.svg"
          width={400}
          height={400}
          sizes="(max-width: 768px) 100vw, 25vw"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              {product.brand}
            </span>
            <Badge>{product.category}</Badge>
          </div>
          <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
            {product.name}
          </h3>
          <PriceDisplay amount={product.price} className="text-sm" />
        </div>

        <div className="flex items-center gap-2 pt-2">
          <a
            href={product.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buy Now: ${product.name} on ${product.brand}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 border border-[var(--accent)] bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Buy Now
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          {wishlistSlot ? <div className="shrink-0">{wishlistSlot}</div> : null}
        </div>
      </div>
    </article>
  );
}
