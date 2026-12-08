import { ExternalLink } from "lucide-react";
import { formatINR } from "@/lib/utils";
import type { OutfitProduct } from "@/types/domain";

interface ProductBreakdownTableProps {
  products: OutfitProduct[];
  estimatedTotal: number;
}

export function ProductBreakdownTable({ products, estimatedTotal }: ProductBreakdownTableProps) {
  return (
    <div className="overflow-x-auto border border-[var(--border)] bg-[var(--bg-primary)]">
      <table aria-label="Product breakdown" className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Individual products included in this outfit and their estimated cost
        </caption>
        <thead>
          <tr className="border-b border-[var(--border)] bg-[var(--bg-secondary)]">
            <th
              scope="col"
              className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]"
            >
              Product
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]"
            >
              Brand
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]"
            >
              Category
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]"
            >
              Price
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]"
            >
              Shop
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b border-[var(--border)]">
              <td className="px-4 py-3 font-medium text-[var(--text-primary)]">{product.name}</td>
              <td className="px-4 py-3 text-[var(--text-secondary)]">{product.brand}</td>
              <td className="px-4 py-3 text-[var(--text-secondary)]">{product.category}</td>
              <td className="px-4 py-3 text-right font-medium text-[var(--text-primary)]">
                {formatINR(product.price)}
              </td>
              <td className="px-4 py-3 text-right">
                <a
                  href={product.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buy Now: ${product.name} at ${product.brand}`}
                  className="inline-flex items-center gap-1 border-b border-[var(--text-primary)] pb-0.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Buy Now
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-[var(--bg-secondary)]">
            <th
              scope="row"
              colSpan={3}
              className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]"
            >
              Estimated Total Outfit Cost
            </th>
            <td className="px-4 py-3 text-right font-serif text-lg font-semibold text-[var(--text-primary)]">
              {formatINR(estimatedTotal)}
            </td>
            <td className="px-4 py-3" />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
