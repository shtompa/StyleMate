import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { SafeImage } from "@/components/shared/safe-image";

const FEATURED_STYLES = [
  {
    id: "old-money",
    title: "Old Money",
    description: "Timeless heritage tailoring & quiet luxury.",
    image: "/images/outfits/riviera-linen-atelier.svg",
  },
  {
    id: "minimalist",
    title: "Minimalist",
    description: "Clean lines, neutral tones & essential forms.",
    image: "/images/outfits/monochrome-gallery-knit.svg",
  },
  {
    id: "smart-casual",
    title: "Smart Casual",
    description: "Effortless polish for workdays and evenings.",
    image: "/images/outfits/terracotta-overshirt-edit.svg",
  },
  {
    id: "streetwear",
    title: "Streetwear",
    description: "Relaxed proportions with contemporary edge.",
    image: "/images/outfits/urban-utility-streetwear.svg",
  },
];

export function StyleCollections() {
  return (
    <section className="py-16 md:py-20" id="collections">
      <PageContainer>
        <div className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
            Signature Aesthetics
          </p>
          <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)] md:text-4xl">
            Popular Style Collections
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_STYLES.map((style) => (
            <Link
              key={style.id}
              href={`/explore?style=${style.id}`}
              className="group border border-[var(--border)] bg-[var(--bg-primary)] p-5 transition-colors hover:bg-[var(--bg-secondary)]"
            >
              <div className="mb-4 aspect-[3/4] w-full overflow-hidden border border-[var(--border)]">
                <SafeImage
                  src={style.image}
                  alt={`${style.title} collection`}
                  width={450}
                  height={600}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mb-1 font-serif text-xl font-semibold text-[var(--text-primary)]">
                {style.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">{style.description}</p>
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
