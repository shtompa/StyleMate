import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "./page-container";

export function Footer() {
  return (
    <footer className="surface-obsidian bg-[var(--bg-obsidian)] text-[var(--text-obsidian)]">
      <PageContainer className="py-16 md:py-20">
        <div className="flex flex-col justify-between gap-12 border-b border-[var(--border-obsidian)] pb-14 lg:flex-row lg:items-end">
          <div className="max-w-xl space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[var(--accent-obsidian)] uppercase">
              Curated Wardrobe Atelier
            </p>
            <h2 className="font-serif text-4xl leading-[1.02] tracking-[-0.02em] sm:text-5xl md:text-6xl">
              Discover <span className="italic text-[var(--accent-obsidian)]">how</span> to wear it.
            </h2>
          </div>

          <Link
            href="/style-quiz"
            className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--text-obsidian)] px-7 py-3.5 text-sm font-medium text-[var(--bg-obsidian)] transition-colors hover:bg-[var(--accent-obsidian)] hover:text-[var(--bg-obsidian)]"
          >
            Take the Style Quiz
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 pt-12 md:grid-cols-3">
          <div className="space-y-3">
            <Link href="/" className="font-serif text-3xl text-[var(--text-obsidian)]">
              StyleMate
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-obsidian-muted)]">
              Complete outfit formulas matched to your climate, occasions, and budget—with direct
              links to every piece.
            </p>
          </div>

          <div className="flex flex-col space-y-2.5">
            <span className="mb-1 text-xs font-medium text-[var(--text-obsidian-muted)]">
              Discover
            </span>
            <Link
              href="/explore"
              className="w-fit text-sm text-[var(--text-obsidian)]/90 transition-colors hover:text-[var(--accent-obsidian)]"
            >
              Explore Outfits
            </Link>
            <Link
              href="/style-quiz"
              className="w-fit text-sm text-[var(--text-obsidian)]/90 transition-colors hover:text-[var(--accent-obsidian)]"
            >
              Find Your Style
            </Link>
            <Link
              href="/recommendations"
              className="w-fit text-sm text-[var(--text-obsidian)]/90 transition-colors hover:text-[var(--accent-obsidian)]"
            >
              For You Recommendations
            </Link>
          </div>

          <div className="flex flex-col justify-between space-y-4">
            <div className="flex flex-col space-y-2.5">
              <span className="mb-1 text-xs font-medium text-[var(--text-obsidian-muted)]">
                Account
              </span>
              <Link
                href="/wishlist"
                className="w-fit text-sm text-[var(--text-obsidian)]/90 transition-colors hover:text-[var(--accent-obsidian)]"
              >
                Saved Wishlist
              </Link>
              <Link
                href="/profile"
                className="w-fit text-sm text-[var(--text-obsidian)]/90 transition-colors hover:text-[var(--accent-obsidian)]"
              >
                Profile &amp; Preferences
              </Link>
            </div>
            <p className="text-xs font-medium text-[var(--text-obsidian-muted)]">
              © {new Date().getFullYear()} StyleMate. Editorial Fashion Discovery.
            </p>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
