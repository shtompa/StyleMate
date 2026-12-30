"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { SafeImage } from "@/components/shared/safe-image";

const CHAPTERS = [
  {
    id: "silhouette",
    label: "Full Silhouette",
    heading: "One balanced formula. Three intentional layers.",
    detail:
      "Every great outfit starts with proportion—airy relaxed volume up top anchored by tailored taper and clean grounding footwear.",
    meta: "Linen Summer Tailoring · Total ₹11,470",
    pinIndex: null as number | null,
  },
  {
    id: "topwear",
    label: "01 · Topwear",
    heading: "Relaxed Linen Camp Shirt",
    detail:
      "Unfasten the top two buttons and roll cuffs twice to soften the neckline and expose a slim leather watch.",
    meta: "Zara · ₹2,990",
    pinIndex: 0,
  },
  {
    id: "bottomwear",
    label: "02 · Bottomwear",
    heading: "Pleated Cotton Chinos",
    detail:
      "Single-pleat beige cotton creates clean vertical drape from waist to ankle—breathable from sunlit terrace to dinner.",
    meta: "UNIQLO · ₹2,990",
    pinIndex: 1,
  },
  {
    id: "footwear",
    label: "03 · Footwear",
    heading: "Cognac Suede Penny Loafers",
    detail:
      "Skip socks to keep the ankle silhouette light and let rich cognac suede warm up the ivory-and-sand palette.",
    meta: "Massimo Dutti · ₹5,490",
    pinIndex: 2,
  },
] as const;

const PINS = [
  { x: 50, y: 36, label: "Topwear" },
  { x: 50, y: 63, label: "Bottomwear" },
  { x: 47, y: 89, label: "Footwear" },
];

export function AnatomyScrollChapter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 340,
    damping: 38,
    mass: 0.25,
  });

  // Exact camera pan/zoom using top/middle/bottom garment coordinates (no empty edge gap)
  const imageScale = useTransform(
    smoothProgress,
    [0, 0.18, 0.3, 0.46, 0.6, 0.76, 0.92],
    shouldReduceMotion ? [1, 1, 1, 1, 1, 1, 1] : [1, 1, 1.42, 1.42, 1.48, 1.65, 1.65]
  );
  const imageY = useTransform(
    smoothProgress,
    [0, 0.18, 0.3, 0.46, 0.6, 0.76, 0.92],
    shouldReduceMotion
      ? ["0%", "0%", "0%", "0%", "0%", "0%", "0%"]
      : ["0%", "0%", "14%", "14%", "-14%", "-30%", "-30%"]
  );
  const progressBarScale = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (value < 0.22) {
      setActiveIndex(0);
    } else if (value < 0.5) {
      setActiveIndex(1);
    } else if (value < 0.72) {
      setActiveIndex(2);
    } else {
      setActiveIndex(3);
    }
  });

  const activeChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];

  return (
    <section
      className="bg-[var(--bg-secondary)]/65 py-20 md:py-24"
      aria-labelledby="anatomy-heading"
    >
      <PageContainer>
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-medium text-[var(--accent)]">
              Scroll to inspect every layer
            </p>
            <h2
              id="anatomy-heading"
              className="font-serif text-4xl font-normal tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl"
            >
              Anatomy of a <span className="italic text-[var(--accent)]">look.</span>
            </h2>
          </div>

          <Link
            href="/outfits/linen-summer-tailoring"
            className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--text-primary)] px-6 py-3 text-xs font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)]"
          >
            Shop This Formula
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop Pinned Apple-Style Scrollytelling Stage */}
        <div ref={containerRef} className="relative hidden md:block md:h-[220svh]">
          <div className="sticky top-20 grid min-h-[70svh] grid-cols-12 items-center gap-8 lg:gap-12">
            {/* Pinned Image Camera Stage */}
            <div className="fade-group relative col-span-6 mx-auto aspect-[3/4] max-h-[74svh] w-full max-w-[540px] overflow-hidden rounded-[24px] bg-[var(--bg-media)] shadow-[var(--shadow-float)]">
              <motion.div
                style={{ scale: imageScale, y: imageY }}
                className="relative h-full w-full"
              >
                <SafeImage
                  src="/images/outfits/linen-summer-tailoring.jpg"
                  alt="Linen Summer Tailoring full-body outfit with zoomable garment focus"
                  width={864}
                  height={1152}
                  sizes="540px"
                  className="h-full w-full object-cover object-top"
                />

                {PINS.map((pin, idx) => {
                  const isHighlighted = activeChapter.pinIndex === idx;
                  return (
                    <span
                      key={pin.label}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      aria-hidden="true"
                      className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-semibold transition-[background-color,color,box-shadow,transform] duration-300 ${
                        isHighlighted
                          ? "scale-125 bg-[var(--accent)] text-white shadow-[var(--shadow-accent)] ring-4 ring-white/60"
                          : "scale-90 bg-[var(--overlay-pill)] text-[var(--text-obsidian)]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                  );
                })}
              </motion.div>

              {/* Floating translucent caption pill (>= 4.88:1 for accent-obsidian over #fff) */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-full bg-[var(--overlay-pill)] px-4 py-2 text-xs font-medium text-[var(--text-obsidian)] backdrop-blur-md">
                <span>{activeChapter.label}</span>
                <span className="tabular-nums font-medium text-[var(--accent-obsidian)]">
                  {activeChapter.meta}
                </span>
              </div>
            </div>

            {/* Right Synchronized Editorial Chapter Rail */}
            <div className="col-span-6 flex items-stretch gap-8">
              {/* Thin vertical progress meter */}
              <div
                aria-hidden="true"
                className="relative hidden w-[2px] shrink-0 overflow-hidden rounded-full bg-[var(--border-strong)] lg:block"
              >
                <motion.div
                  style={{ scaleY: progressBarScale, transformOrigin: "top" }}
                  className="h-full w-full bg-[var(--accent)]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center space-y-5">
                {CHAPTERS.map((chapter, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={chapter.id}
                      className={`rounded-[20px] p-5 transition-[background-color,box-shadow] duration-300 ${
                        isActive
                          ? "bg-[var(--bg-elevated)] shadow-[var(--shadow-soft)] ring-1 ring-[var(--border)]"
                          : "bg-transparent"
                      }`}
                    >
                      <p
                        className={`mb-1 text-xs font-medium ${
                          isActive ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"
                        }`}
                      >
                        {chapter.label}
                      </p>
                      <h3
                        className={`font-serif text-3xl font-normal leading-tight tracking-[-0.02em] ${
                          isActive ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {chapter.heading}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {chapter.detail}
                      </p>
                      {isActive ? (
                        <p className="tabular-nums mt-3 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                          {chapter.meta}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Graceful Stacked Editorial Fallback (zero scroll trap) */}
        <div className="space-y-6 md:hidden">
          <div className="overflow-hidden rounded-[20px] bg-[var(--bg-media)]">
            <SafeImage
              src="/images/outfits/linen-summer-tailoring.jpg"
              alt="Linen Summer Tailoring full-body outfit"
              width={864}
              height={1152}
              sizes="100vw"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
          <div className="grid grid-cols-1 gap-3">
            {CHAPTERS.slice(1).map((chapter) => (
              <div
                key={chapter.id}
                className="rounded-[18px] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-soft)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[var(--accent)]">{chapter.label}</span>
                  <span className="tabular-nums text-xs font-semibold text-[var(--text-primary)]">
                    {chapter.meta}
                  </span>
                </div>
                <h3 className="mt-1 font-serif text-2xl font-normal text-[var(--text-primary)]">
                  {chapter.heading}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {chapter.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
