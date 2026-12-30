import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/shared/price-display";
import { SafeImage } from "@/components/shared/safe-image";
import { OutfitProduct } from "@/types/domain";

interface ProductCardProps {
  product: OutfitProduct;
  wishlistSlot?: ReactNode;
  isHighlighted?: boolean;
  onHover?: () => void;
}

export function ProductCard({
  product,
  wishlistSlot,
  isHighlighted = false,
  onHover,
}: ProductCardProps) {
  return (
    <article
      onMouseEnter={onHover}
      onFocus={onHover}
      className={`group flex flex-col rounded-[var(--radius-card)] bg-[var(--bg-elevated)] p-3.5 transition-[box-shadow,transform] duration-300 ${
        isHighlighted
          ? "shadow-[var(--shadow-accent)] ring-1 ring-[var(--accent)]"
          : "shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-float)]"
      }`}
    >
      <div className="relative mb-3.5 aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[var(--bg-secondary)]">
        <SafeImage
          src={product.imageUrl}
          alt={product.name}
          fallbackSrc="/images/products/topwear.jpg"
          width={480}
          height={360}
          sizes="(max-width: 768px) 100vw, 25vw"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {wishlistSlot ? (
          <div className="absolute right-2.5 top-2.5 rounded-full bg-[var(--glass-light)] shadow-[var(--shadow-soft)] backdrop-blur-md">
            {wishlistSlot}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 px-1 pb-1">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[var(--text-tertiary)]">
              {product.brand}
            </span>
            <Badge variant="default">{product.category}</Badge>
          </div>
          <h3 className="text-[15px] font-medium leading-snug text-[var(--text-primary)]">
            {product.name}
          </h3>
          <PriceDisplay
            amount={product.price}
            className="tabular-nums text-sm font-semibold text-[var(--text-primary)]"
          />
        </div>

        <a
          href={product.productUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buy Now: ${product.name} on ${product.brand}`}
          className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--text-primary)] px-4 py-2.5 text-xs font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)]"
        >
          Buy Now
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
