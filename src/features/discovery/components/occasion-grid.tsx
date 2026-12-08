import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { StaggerGrid, StaggerItem } from "@/components/motion/motion-primitives";
import { SafeImage } from "@/components/shared/safe-image";
import { OCCASIONS } from "@/config/taxonomy";

const OCCASION_NOTES: Record<(typeof OCCASIONS)[number]["id"], string> = {
  everyday: "Effortless daily staples",
  office: "Tailored weekday polish",
  "date-night": "Refined evening ease",
  party: "Statement silhouettes",
  wedding: "Heritage & celebration",
  travel: "Breathable capsule sets",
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
    <section className="border-b border-[var(--border)] bg-[var(--bg-secondary)]/55 py-16 md:py-24">
      <PageContainer>
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Dress With Intention
            </p>
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)] md:text-4xl">
              Shop by Occasion
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Every formula is calibrated around dress code, weather, and movement across the
            calendar.
          </p>
        </div>

        <StaggerGrid className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {OCCASIONS.map((occasion, idx) => (
            <StaggerItem key={occasion.id}>
              <Link
                href={`/explore?occasion=${occasion.id}`}
                className="group relative block aspect-[3/4] overflow-hidden border border-[var(--border)] bg-[var(--bg-obsidian)] transition-colors hover:border-[var(--accent)]"
              >
                <SafeImage
                  src={OCCASION_IMAGES[occasion.id]}
                  alt=""
                  width={360}
                  height={480}
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 17vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121110]/95 via-[#121110]/35 to-[#121110]/10"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-4">
                  <span className="mb-1 font-mono text-[10px] tracking-[0.12em] text-[var(--accent-obsidian)]">
                    0{idx + 1}
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-xl font-medium text-[var(--text-obsidian)]">
                      {occasion.label}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[var(--text-obsidian)] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent-obsidian)]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--text-obsidian-muted)]">
                    {OCCASION_NOTES[occasion.id]}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </PageContainer>
    </section>
  );
}
