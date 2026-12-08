import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { StaggerGrid, StaggerItem } from "@/components/motion/motion-primitives";
import { SafeImage } from "@/components/shared/safe-image";

const FEATURED_STYLES = [
  {
    id: "old-money",
    index: "01",
    title: "Old Money",
    description: "Timeless heritage tailoring & quiet luxury.",
    image: "/images/outfits/riviera-linen-atelier.jpg",
  },
  {
    id: "minimalist",
    index: "02",
    title: "Minimalist",
    description: "Clean lines, neutral tones & essential forms.",
    image: "/images/outfits/monochrome-gallery-knit.jpg",
  },
  {
    id: "smart-casual",
    index: "03",
    title: "Smart Casual",
    description: "Effortless polish for workdays and evenings.",
    image: "/images/outfits/terracotta-overshirt-edit.jpg",
  },
  {
    id: "streetwear",
    index: "04",
    title: "Streetwear",
    description: "Relaxed proportions with contemporary edge.",
    image: "/images/outfits/urban-utility-streetwear.jpg",
  },
];

export function StyleCollections() {
  return (
    <section className="py-16 md:py-24" id="collections">
      <PageContainer>
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Signature Aesthetics
            </p>
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)] md:text-4xl">
              Popular Style Collections
            </h2>
          </div>
          <Link
            href="/style-quiz"
            className="w-fit border-b border-[var(--text-primary)] pb-0.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Match Your Aesthetic
          </Link>
        </div>

        <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_STYLES.map((style) => (
            <StaggerItem key={style.id}>
              <Link
                href={`/explore?style=${style.id}`}
                className="group block border border-[var(--border)] bg-[var(--bg-primary)] p-5 transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)]"
              >
                <div className="mb-4 aspect-[3/4] w-full overflow-hidden border border-[var(--border)]">
                  <SafeImage
                    src={style.image}
                    alt={`${style.title} collection`}
                    width={450}
                    height={600}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--accent)]">
                    {style.index}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--text-secondary)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mb-1 font-serif text-xl font-semibold text-[var(--text-primary)]">
                  {style.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">{style.description}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </PageContainer>
    </section>
  );
}
