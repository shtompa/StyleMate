import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { RevealBlock } from "@/components/motion/motion-primitives";
import { SafeImage } from "@/components/shared/safe-image";

const CATEGORY_CARDS = [
  {
    id: "women",
    title: "Women",
    subtitle: "Fluid tailoring, satin drapes & quiet luxury capsules.",
    href: "/explore?category=women",
    image: "/images/outfits/riviera-linen-atelier.jpg",
  },
  {
    id: "men",
    title: "Men",
    subtitle: "Crisp shirting, relaxed linen & structured outerwear.",
    href: "/explore?category=men",
    image: "/images/outfits/terracotta-overshirt-edit.jpg",
  },
];

export function CategoryCards() {
  return (
    <section className="py-20 md:py-28">
      <PageContainer>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CATEGORY_CARDS.map((card, idx) => (
            <RevealBlock key={card.id} delay={idx * 0.08}>
              <Link
                href={card.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[24px] bg-[var(--bg-secondary)]"
              >
                <SafeImage
                  src={card.image}
                  alt={`${card.title} curated fashion collection`}
                  width={864}
                  height={1152}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161412]/78 via-[#161412]/16 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div className="max-w-sm">
                    <h3 className="font-serif text-4xl font-normal tracking-[-0.02em] text-white sm:text-5xl">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/85">{card.subtitle}</p>
                  </div>
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[var(--text-primary)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[var(--accent)] group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </RevealBlock>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
