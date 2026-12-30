import { ExternalLink } from "lucide-react";
import { formatINR } from "@/lib/utils";
import type { OutfitProduct } from "@/types/domain";

interface ProductBreakdownTableProps {
  products: OutfitProduct[];
  estimatedTotal: number;
}

export function ProductBreakdownTable({ products, estimatedTotal }: ProductBreakdownTableProps) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-card)] bg-[var(--bg-secondary)]/70 p-2 sm:p-4">
      <table aria-label="Product breakdown" className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Individual products included in this outfit and their estimated cost
        </caption>
        <thead>
          <tr className="border-b border-[var(--border)]">
            <th scope="col" className="px-4 py-3 text-xs font-medium text-[var(--text-tertiary)]">
              Piece
            </th>
            <th scope="col" className="px-4 py-3 text-xs font-medium text-[var(--text-tertiary)]">
              Brand
            </th>
            <th scope="col" className="px-4 py-3 text-xs font-medium text-[var(--text-tertiary)]">
              Category
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-medium text-[var(--text-tertiary)]"
            >
              Price
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-medium text-[var(--text-tertiary)]"
            >
              Direct Link
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {products.map((product) => (
            <tr key={product.id} className="transition-colors hover:bg-white/60">
              <td className="px-4 py-3.5 font-medium text-[var(--text-primary)]">{product.name}</td>
              <td className="px-4 py-3.5 text-[var(--text-secondary)]">{product.brand}</td>
              <td className="px-4 py-3.5 text-[var(--text-secondary)]">{product.category}</td>
              <td className="tabular-nums px-4 py-3.5 text-right font-medium text-[var(--text-primary)]">
                {formatINR(product.price)}
              </td>
              <td className="px-4 py-3.5 text-right">
                <a
                  href={product.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buy Now: ${product.name} at ${product.brand}`}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-[var(--shadow-soft)] transition-[background-color,color,box-shadow] hover:bg-[var(--accent)] hover:text-white hover:shadow-[var(--shadow-accent)]"
                >
                  Buy Now
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th
              scope="row"
              colSpan={3}
              className="px-4 pb-2 pt-5 text-xs font-medium text-[var(--text-secondary)]"
            >
              Estimated total outfit cost
            </th>
            <td className="tabular-nums px-4 pb-2 pt-5 text-right font-serif text-2xl text-[var(--text-primary)]">
              {formatINR(estimatedTotal)}
            </td>
            <td className="px-4 pb-2 pt-5" />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
