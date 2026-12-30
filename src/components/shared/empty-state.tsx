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
    <div className="rounded-[var(--radius-card)] bg-[var(--bg-secondary)] px-6 py-16 text-center">
      <h3 className="font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--text-primary)]">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
        {description}
      </p>
      {actionHref && actionLabel ? (
        <div className="mt-7">
          <Link
            href={actionHref}
            className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[var(--text-primary)] px-7 py-3 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)]"
          >
            {actionLabel}
          </Link>
        </div>
      ) : null}
      {actionSlot ? <div className="mt-7">{actionSlot}</div> : null}
    </div>
  );
}
