import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-2 pt-6">
      <Button variant="ghost" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        Prev<span className="sr-only"> page</span>
      </Button>

      <div className="flex items-center gap-1 rounded-full bg-[var(--bg-secondary)] p-1">
        {pages.map((item) => {
          const isCurrent = item === page;
          return (
            <button
              key={item}
              type="button"
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => onPageChange(item)}
              className={`tabular-nums h-8 w-8 shrink-0 whitespace-nowrap rounded-full text-xs font-medium transition-colors ${
                isCurrent
                  ? "bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[var(--shadow-soft)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <Button
        variant="ghost"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next<span className="sr-only"> page</span>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </nav>
  );
}
