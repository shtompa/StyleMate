import Link from "next/link";
import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  actionSlot?: ReactNode;
}

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
  actionSlot,
}: EmptyStateProps) {
  return (
    <div className="border border-[var(--border)] bg-[var(--bg-secondary)] px-6 py-12 text-center">
      <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">{description}</p>
      {actionHref && actionLabel ? (
        <div className="mt-6">
          <Link
            href={actionHref}
            className="inline-flex items-center border border-[var(--accent)] bg-[var(--accent)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            {actionLabel}
          </Link>
        </div>
      ) : null}
      {actionSlot ? <div className="mt-6">{actionSlot}</div> : null}
    </div>
  );
}
