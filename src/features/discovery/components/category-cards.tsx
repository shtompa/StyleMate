import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { SafeImage } from "@/components/shared/safe-image";

const CATEGORY_CARDS = [
  {
    id: "women",
    title: "Women",
    subtitle: "Fluid tailoring, satin drapes & elevated daily capsules.",
    href: "/explore?category=women",
    image: "/images/outfits/riviera-linen-atelier.svg",
  },
  {
    id: "men",
    title: "Men",
    subtitle: "Crisp shirting, relaxed linen & architectural outerwear.",
    href: "/explore?category=men",
    image: "/images/outfits/linen-summer-tailoring.svg",
  },
];

export function CategoryCards() {
  return (
    <section className="border-b border-[var(--border)] py-16 md:py-20">
      <PageContainer>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {CATEGORY_CARDS.map((card) => (
            <div
              key={card.id}
              className="group flex flex-col justify-between border border-[var(--border)] bg-[var(--bg-secondary)] p-6 md:p-8"
            >
              <div className="mb-6 aspect-[4/3] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-primary)]">
                <SafeImage
                  src={card.image}
                  alt={`${card.title} curated fashion collection`}
                  width={600}
                  height={450}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                    Curated Wardrobe
                  </p>
                  <h3 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{card.subtitle}</p>
                </div>
                <Link
                  href={card.href}
                  className="shrink-0 border-b border-[var(--text-primary)] pb-0.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Explore {card.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
