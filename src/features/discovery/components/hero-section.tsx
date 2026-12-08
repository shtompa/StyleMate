import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { SafeImage } from "@/components/shared/safe-image";

export function HeroSection() {
  return (
    <section className="border-b border-[var(--border)] py-12 md:py-20">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              Autumn / Winter Editorial
            </p>
            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)] md:text-[56px]">
              Don&apos;t just discover clothes. Discover how to wear them.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              Curated outfit formulas, considered silhouettes, and personal styling tailored to your
              wardrobe and everyday rhythm.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/explore"
                className="inline-flex items-center border border-[var(--accent)] bg-[var(--accent)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Explore Outfits
              </Link>
              <Link
                href="/style-quiz"
                className="inline-flex items-center border border-[var(--text-primary)] bg-transparent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
              >
                Take Style Quiz
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-lg lg:ml-auto">
              <div className="aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
                <SafeImage
                  src="/images/outfits/hero-editorial.svg"
                  alt="Editorial lookbook featuring layered tailored neutrals"
                  width={600}
                  height={800}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 512px"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="w-full border border-t-0 border-[var(--border)] bg-[var(--bg-secondary)] p-5">
                <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
                    Look Breakdown
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                    3 Pieces
                  </span>
                </div>
                <ul className="space-y-2 text-xs">
                  <li className="flex items-center justify-between">
                    <span className="text-[var(--text-primary)]">Relaxed Linen Shirt</span>
                    <span className="font-medium text-[var(--text-secondary)]">₹2,990</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-[var(--text-primary)]">Pleated Cotton Chinos</span>
                    <span className="font-medium text-[var(--text-secondary)]">₹2,990</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-[var(--text-primary)]">Suede Penny Loafers</span>
                    <span className="font-medium text-[var(--text-secondary)]">₹5,490</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
