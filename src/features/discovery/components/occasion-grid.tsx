import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { SafeImage } from "@/components/shared/safe-image";
import { OCCASIONS } from "@/config/taxonomy";

const OCCASION_NOTES: Record<(typeof OCCASIONS)[number]["id"], string> = {
  everyday: "Daily staples",
  office: "Weekday polish",
  "date-night": "Evening ease",
  party: "Statement layers",
  wedding: "Festive heritage",
  travel: "Light capsules",
};

const OCCASION_IMAGES: Record<(typeof OCCASIONS)[number]["id"], string> = {
  everyday: "/images/outfits/weekend-minimal-essentials.jpg",
  office: "/images/outfits/boardroom-oxford-precision.jpg",
  "date-night": "/images/outfits/midnight-silk-slip-edit.jpg",
  party: "/images/outfits/terracotta-overshirt-edit.jpg",
  wedding: "/images/outfits/heritage-bandhgala-evening.jpg",
  travel: "/images/outfits/riviera-linen-atelier.jpg",
};

export function OccasionGrid() {
  return (
    <section className="py-16 md:py-24">
      <PageContainer>
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 text-xs font-medium text-[var(--accent)]">Dress with intention</p>
            <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--text-primary)] md:text-5xl">
              Shop by occasion
            </h2>
          </div>
          <Link
            href="/explore"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            All occasions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Clean horizontal editorial rail on mobile, spacious 3×2 / 6-col on desktop */}
        <div className="scroll-view-reveal flex max-w-full gap-4 overflow-x-auto pb-2 no-scrollbar sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-6">
          {OCCASIONS.map((occasion) => (
            <Link
              key={occasion.id}
              href={`/explore?occasion=${occasion.id}`}
              className="group w-[176px] shrink-0 sm:w-auto"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-media)] bg-[var(--bg-secondary)]">
                <SafeImage
                  src={OCCASION_IMAGES[occasion.id]}
                  alt=""
                  width={360}
                  height={480}
                  sizes="(max-width: 640px) 176px, (max-width: 1024px) 33vw, 17vw"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 px-0.5">
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                    {occasion.label}
                  </p>
                  <p className="text-xs font-medium text-[var(--text-tertiary)]">
                    {OCCASION_NOTES[occasion.id]}
                  </p>
                </div>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[var(--text-tertiary)] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
