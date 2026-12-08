import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { OCCASIONS } from "@/config/taxonomy";

const OCCASION_NOTES: Record<(typeof OCCASIONS)[number]["id"], string> = {
  everyday: "Effortless daily staples",
  office: "Tailored weekday polish",
  "date-night": "Refined evening ease",
  party: "Statement silhouettes",
  wedding: "Heritage & celebration",
  travel: "Breathable capsule sets",
};

export function OccasionGrid() {
  return (
    <section className="border-b border-[var(--border)] py-16 md:py-20">
      <PageContainer>
        <div className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
            Dress With Intention
          </p>
          <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)] md:text-4xl">
            Shop by Occasion
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {OCCASIONS.map((occasion) => (
            <Link
              key={occasion.id}
              href={`/explore?occasion=${occasion.id}`}
              className="group flex flex-col justify-between border border-[var(--border)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[var(--text-primary)]"
            >
              <p className="mb-8 text-xs text-[var(--text-secondary)]">
                {OCCASION_NOTES[occasion.id]}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-serif text-xl font-medium text-[var(--text-primary)]">
                  {occasion.label}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)]"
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
