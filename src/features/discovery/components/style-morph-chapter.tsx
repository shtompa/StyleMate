"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { SafeImage } from "@/components/shared/safe-image";

const MORPH_WORLDS = [
  {
    id: "old-money",
    title: "Quiet Luxury",
    subtitle: "Breathable linen tailoring, warm sandstone neutrals, zero logos.",
    image: "/images/outfits/riviera-linen-atelier.jpg",
    href: "/explore?style=old-money",
    palette: ["#FAF9F6", "#D9C9B4", "#6B5847"],
  },
  {
    id: "minimalist",
    title: "Gallery Minimal",
    subtitle: "Fine-gauge monochrome knitwear anchored by crisp architectural lines.",
    image: "/images/outfits/monochrome-gallery-knit.jpg",
    href: "/explore?style=minimalist",
    palette: ["#161412", "#6F6B66", "#EFECE6"],
  },
  {
    id: "traditional",
    title: "Modern Heritage",
    subtitle: "Structured Bandhgala evening tailoring crafted for contemporary celebrations.",
    image: "/images/outfits/heritage-bandhgala-evening.jpg",
    href: "/explore?style=traditional",
    palette: ["#171513", "#C6A467", "#4A3E32"],
  },
] as const;

export function StyleMorphChapter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Apple-style clip-path wipe tightly synchronized with active chapter thresholds
  const clipLayer1 = useTransform(
    scrollYProgress,
    [0.18, 0.42],
    shouldReduceMotion
      ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
      : ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const clipLayer2 = useTransform(
    scrollYProgress,
    [0.52, 0.76],
    shouldReduceMotion
      ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
      : ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );

  useMotionValueEvent(scrollYProgress, "change", (val) => {
    if (val < 0.32) {
      setActiveIndex(0);
    } else if (val < 0.64) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  const activeWorld = MORPH_WORLDS[activeIndex] ?? MORPH_WORLDS[0];

  return (
    <section
      className="bg-[var(--bg-obsidian)] py-20 text-[var(--text-obsidian)] md:py-24"
      id="collections"
      aria-labelledby="morph-heading"
    >
      <PageContainer>
        {/* Desktop Pinned Clip-Path Morph */}
        <div ref={sectionRef} className="relative hidden md:block md:h-[220vh]">
          <div className="sticky top-24 grid min-h-[72vh] grid-cols-12 items-center gap-12">
            <div className="col-span-5 space-y-7">
              <div>
                <p className="mb-3 text-xs font-medium tracking-[0.1em] text-[var(--accent-obsidian)] uppercase">
                  Signature Aesthetics
                </p>
                <h2
                  id="morph-heading"
                  className="font-serif text-5xl font-normal leading-[0.98] tracking-[-0.025em] lg:text-6xl"
                >
                  Same wardrobe ethos.{" "}
                  <span className="italic text-[var(--accent-obsidian)]">Shifting mood.</span>
                </h2>
              </div>

              <div className="space-y-4">
                {MORPH_WORLDS.map((world, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={world.id}
                      className={`border-l-2 pl-5 transition-all duration-300 ${
                        isActive
                          ? "border-[var(--accent-obsidian)]"
                          : "border-[var(--border-obsidian)]"
                      }`}
                    >
                      <h3
                        className={`font-serif text-3xl font-normal tracking-[-0.015em] transition-colors ${
                          isActive
                            ? "text-[var(--text-obsidian)]"
                            : "text-[var(--text-obsidian-muted)]"
                        }`}
                      >
                        {world.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-obsidian-muted)]">
                        {world.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 lg:gap-6">
                <div
                  role="group"
                  className="flex items-center gap-2"
                  aria-label="Color palette swatches"
                >
                  {activeWorld.palette.map((hex) => (
                    <span
                      key={hex}
                      style={{ backgroundColor: hex }}
                      className="h-6 w-6 rounded-full ring-1 ring-white/25 transition-colors duration-500"
                    />
                  ))}
                </div>

                <Link
                  href={activeWorld.href}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--text-obsidian)] px-6 py-3 text-xs font-medium text-[var(--bg-obsidian)] transition-colors hover:bg-[var(--accent-obsidian)]"
                >
                  Explore {activeWorld.title}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative col-span-7 mx-auto aspect-[3/4] max-h-[72vh] w-full max-w-[540px] overflow-hidden rounded-[24px] bg-[var(--bg-obsidian-card)] shadow-[var(--shadow-overlay)]">
              {/* Base World 0 */}
              <SafeImage
                src={MORPH_WORLDS[0].image}
                alt={`${MORPH_WORLDS[0].title} editorial look`}
                width={864}
                height={1152}
                sizes="540px"
                className="h-full w-full object-cover object-top"
              />

              {/* Scroll-wiped World 1 */}
              <motion.div
                style={{ clipPath: clipLayer1 }}
                className="absolute inset-0 will-change-[clip-path]"
              >
                <SafeImage
                  src={MORPH_WORLDS[1].image}
                  alt={`${MORPH_WORLDS[1].title} editorial look`}
                  width={864}
                  height={1152}
                  sizes="540px"
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>

              {/* Scroll-wiped World 2 */}
              <motion.div
                style={{ clipPath: clipLayer2 }}
                className="absolute inset-0 will-change-[clip-path]"
              >
                <SafeImage
                  src={MORPH_WORLDS[2].image}
                  alt={`${MORPH_WORLDS[2].title} editorial look`}
                  width={864}
                  height={1152}
                  sizes="540px"
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>

              <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#161412]/70 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                {activeWorld.title} · {activeIndex + 1} / {MORPH_WORLDS.length}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Clean Horizontal Scroll Showcase */}
        <div className="space-y-8 md:hidden">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.1em] text-[var(--accent-obsidian)] uppercase">
              Signature Aesthetics
            </p>
            <h2 className="font-serif text-4xl font-normal leading-tight">
              Shifting <span className="italic text-[var(--accent-obsidian)]">moods.</span>
            </h2>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {MORPH_WORLDS.map((world) => (
              <Link
                key={world.id}
                href={world.href}
                className="w-[78vw] max-w-xs shrink-0 space-y-3"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-[20px] bg-[var(--bg-obsidian-card)]">
                  <SafeImage
                    src={world.image}
                    alt={`${world.title} editorial look`}
                    width={864}
                    height={1152}
                    sizes="78vw"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-2xl font-normal">{world.title}</h3>
                    <p className="text-xs text-[var(--text-obsidian-muted)]">{world.subtitle}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
