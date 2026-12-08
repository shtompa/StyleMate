import Link from "next/link";
import { PageContainer } from "./page-container";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <PageContainer className="grid grid-cols-1 gap-8 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <Link href="/" className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            StyleMate
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
            Don&apos;t just discover clothes. Discover how to wear them—curated outfit formulas and
            personal styling.
          </p>
        </div>

        <div className="flex flex-col space-y-2.5">
          <span className="mb-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
            Discover
          </span>
          <Link
            href="/explore"
            className="w-fit text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Explore Outfits
          </Link>
          <Link
            href="/style-quiz"
            className="w-fit text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Find Your Style
          </Link>
          <Link
            href="/recommendations"
            className="w-fit text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Recommendations
          </Link>
        </div>

        <div className="flex flex-col justify-between space-y-4">
          <div className="flex flex-col space-y-2.5">
            <span className="mb-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
              Account
            </span>
            <Link
              href="/wishlist"
              className="w-fit text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              Wishlist
            </Link>
            <Link
              href="/profile"
              className="w-fit text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              Profile &amp; Preferences
            </Link>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            © {new Date().getFullYear()} StyleMate. Editorial Fashion Discovery.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
