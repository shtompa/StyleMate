"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { SafeImage } from "@/components/shared/safe-image";

interface HeroPiece {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: string;
  x: number;
  y: number;
}

interface HeroLook {
  id: string;
  label: string;
  seasonTag: string;
  title: string;
  totalPrice: string;
  href: string;
  image: string;
  alt: string;
  pieces: HeroPiece[];
}

const HERO_LOOKS: HeroLook[] = [
  {
    id: "linen-tailoring",
    label: "Linen Tailoring",
    seasonTag: "Season 04 · Coastal Tailoring",
    title: "Linen Summer Tailoring",
    totalPrice: "₹11,470",
    href: "/outfits/linen-summer-tailoring",
    image: "/images/outfits/hero-editorial.jpg",
    alt: "South Asian man in an ivory linen camp-collar shirt, pleated beige chinos, and cognac suede penny loafers on a sunlit limestone terrace",
    pieces: [
      {
        id: "shirt",
        name: "Relaxed Linen Camp Shirt",
        brand: "Zara",
        category: "Topwear",
        price: "₹2,990",
        x: 50,
        y: 36,
      },
      {
        id: "chinos",
        name: "Pleated Cotton Chinos",
        brand: "UNIQLO",
        category: "Bottomwear",
        price: "₹2,990",
        x: 50,
        y: 63,
      },
      {
        id: "loafers",
        name: "Suede Penny Loafers",
        brand: "Massimo Dutti",
        category: "Footwear",
        price: "₹5,490",
        x: 47,
        y: 89,
      },
    ],
  },
  {
    id: "boardroom-oxford",
    label: "Boardroom Precision",
    seasonTag: "Season 04 · Architectural Formal",
    title: "Boardroom Oxford Precision",
    totalPrice: "₹6,984",
    href: "/outfits/boardroom-oxford-precision",
    image: "/images/outfits/boardroom-oxford-precision.jpg",
    alt: "Man wearing a pale sky-blue Oxford shirt, charcoal wool trousers, leather watch, and espresso loafers in a sunlit oak gallery",
    pieces: [
      {
        id: "oxford",
        name: "Crisp Oxford Button-Down",
        brand: "Marks & Spencer",
        category: "Topwear",
        price: "₹1,999",
        x: 50,
        y: 35,
      },
      {
        id: "trousers",
        name: "Tailored Wool-Blend Trousers",
        brand: "Zara",
        category: "Bottomwear",
        price: "₹2,490",
        x: 49,
        y: 64,
      },
      {
        id: "watch",
        name: "Vintage Leather Dress Watch",
        brand: "Casio",
        category: "Accessories",
        price: "₹2,495",
        x: 62,
        y: 48,
      },
    ],
  },
  {
    id: "bandhgala-evening",
    label: "Heritage Evening",
    seasonTag: "Season 04 · Modern Couture",
    title: "Heritage Bandhgala Evening",
    totalPrice: "₹10,984",
    href: "/outfits/heritage-bandhgala-evening",
    image: "/images/outfits/heritage-bandhgala-evening.jpg",
    alt: "Indian man in a black textured Nehru Bandhgala jacket with ivory pocket square and slim black trousers in a golden sandstone courtyard",
    pieces: [
      {
        id: "bandhgala",
        name: "Textured Nehru Bandhgala Jacket",
        brand: "Manyavar",
        category: "Ethnic",
        price: "₹5,999",
        x: 49,
        y: 38,
      },
      {
        id: "trousers-black",
        name: "Tailored Wool-Blend Trousers",
        brand: "Zara",
        category: "Bottomwear",
        price: "₹2,490",
        x: 49,
        y: 68,
      },
      {
        id: "watch-evening",
        name: "Vintage Leather Dress Watch",
        brand: "Casio",
        category: "Accessories",
        price: "₹2,495",
        x: 38,
        y: 52,
      },
    ],
  },
];

export function HeroSection() {
  const [activeLookIndex, setActiveLookIndex] = useState(0);
  const [selectedPieceId, setSelectedPieceId] = useState<string>(HERO_LOOKS[0].pieces[0].id);
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  });

  // Apple-style "Expanding Frame": gentle scale up only without overflowing vertically
  const frameScale = useTransform(
    smoothProgress,
    [0, 0.85],
    shouldReduceMotion ? [1, 1] : [0.97, 1]
  );
  const frameY = useTransform(smoothProgress, [0, 0.85], shouldReduceMotion ? [0, 0] : [0, 0]);
  const introOpacity = useTransform(
    smoothProgress,
    [0, 0.5],
    shouldReduceMotion ? [1, 1] : [1, 0.65]
  );
  const introY = useTransform(smoothProgress, [0, 0.55], shouldReduceMotion ? [0, 0] : [0, -18]);

  const activeLook = HERO_LOOKS[activeLookIndex] ?? HERO_LOOKS[0];
  const activePiece =
    activeLook.pieces.find((piece) => piece.id === selectedPieceId) ?? activeLook.pieces[0];

  function handleSelectLook(index: number) {
    setActiveLookIndex(index);
    setSelectedPieceId(HERO_LOOKS[index].pieces[0].id);
  }

  return (
    <section className="relative bg-[var(--bg-primary)] pb-12 pt-10 md:pb-16 md:pt-14 lg:pb-24">
      <PageContainer>
        {/* Editorial Masthead */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--bg-secondary)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            {activeLook.seasonTag}
          </p>

          <h1 className="font-serif text-[clamp(3rem,7.2vw,6.25rem)] font-normal leading-[0.95] tracking-[-0.03em] text-[var(--text-primary)]">
            Dress the silhouette,{" "}
            <span className="italic text-[var(--accent)]">not just the piece.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
            Complete outfit formulas curated for Indian climates, real occasions, and direct brand
            shopping. Scroll to step inside the lookbook.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/explore"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--text-primary)] px-7 py-3.5 text-sm font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow,transform] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)] active:scale-[0.98]"
            >
              Explore Outfits
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/style-quiz"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--bg-secondary)] px-7 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-[background-color,transform] hover:bg-[var(--border-strong)] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              Take Style Quiz
            </Link>
          </div>
        </motion.div>

        {/* Scroll-linked Expanding Lookbook Stage (sticky only on lg+ where 2-col fits cleanly) */}
        <div ref={stageRef} className="relative mt-10 md:mt-12 lg:min-h-[135svh]">
          <div className="lg:sticky lg:top-20">
            {/* Pill plate selector */}
            <div className="mb-5 flex justify-center">
              <div
                className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-[18px] bg-[var(--bg-secondary)] p-1 sm:flex-nowrap sm:rounded-full"
                role="group"
                aria-label="Featured lookbook selector"
              >
                {HERO_LOOKS.map((look, index) => {
                  const isSelected = index === activeLookIndex;
                  return (
                    <button
                      key={look.id}
                      type="button"
                      onClick={() => handleSelectLook(index)}
                      aria-pressed={isSelected}
                      className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                        isSelected
                          ? "text-[var(--bg-primary)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {isSelected ? (
                        <motion.span
                          layoutId="hero-look-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 -z-0 rounded-full bg-[var(--text-primary)]"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="relative z-10">{look.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Expanding Editorial Frame */}
            <motion.div
              style={{ scale: frameScale, y: frameY }}
              className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-5 overflow-hidden rounded-[var(--radius-sheet)] bg-[var(--bg-secondary)] p-3 shadow-[var(--shadow-float)] sm:p-4 lg:grid-cols-12"
            >
              {/* Primary Interactive Lookbook Portrait */}
              <div className="fade-group relative aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-[var(--bg-media)] lg:col-span-7 lg:aspect-auto lg:min-h-[540px] lg:max-h-[72svh]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLook.id}
                    initial={{ opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="fade-group relative h-full w-full"
                  >
                    <SafeImage
                      src={activeLook.image}
                      alt={activeLook.alt}
                      width={864}
                      height={1152}
                      priority={activeLookIndex === 0}
                      fetchPriority={activeLookIndex === 0 ? "high" : undefined}
                      sizes="(max-width: 1024px) 100vw, 660px"
                      className="h-full w-full object-cover object-top"
                    />

                    {/* Eased multi-stop scrim for banding-free legibility */}
                    <div
                      aria-hidden="true"
                      className="scrim-hero-bottom pointer-events-none absolute inset-x-0 bottom-0 h-32"
                    />

                    {/* Interactive Garment Hotspot Pins (fade together with parent lookbook frame) */}
                    <div>
                      {activeLook.pieces.map((piece, idx) => {
                        const isActivePin = activePiece.id === piece.id;
                        return (
                          <button
                            key={piece.id}
                            type="button"
                            onClick={() => setSelectedPieceId(piece.id)}
                            aria-pressed={isActivePin}
                            style={{ left: `${piece.x}%`, top: `${piece.y}%` }}
                            className="group absolute -translate-x-1/2 -translate-y-1/2 p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            <span
                              className={`relative flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold backdrop-blur-md transition-[background-color,color,box-shadow,transform] duration-200 group-hover:scale-110 ${
                                isActivePin
                                  ? "bg-[var(--accent)] text-white shadow-[var(--shadow-accent)]"
                                  : "bg-[var(--overlay-pill)] text-[var(--text-obsidian)] ring-1 ring-white/50"
                              }`}
                            >
                              {isActivePin ? (
                                <span
                                  className="hotspot-ring pointer-events-none absolute inset-0 rounded-full border border-white/80"
                                  aria-hidden="true"
                                />
                              ) : null}
                              <span className="sr-only">Piece </span>
                              {idx + 1}
                              <span className="sr-only">{`: ${piece.name} (${piece.price})`}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Floating glass quick label (top edge so bottom footwear pin stays unobstructed) */}
                    <div className="pointer-events-none absolute left-4 right-4 top-4 flex items-start justify-between gap-3">
                      <div className="rounded-full bg-[var(--overlay-pill)] px-4 py-2 text-xs font-medium text-[var(--text-obsidian)] backdrop-blur-md">
                        Tap a numbered pin to inspect each piece
                      </div>
                      <span className="tabular-nums hidden rounded-full bg-[var(--glass-light)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] backdrop-blur-md sm:inline-flex">
                        {activeLook.totalPrice} total
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Floating Formula Inspector */}
              <div className="flex flex-col justify-between gap-6 rounded-[18px] bg-[var(--bg-elevated)] p-6 sm:p-7 lg:col-span-5">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[var(--accent)]">Interactive Formula</p>
                  <h2 className="font-serif text-3xl font-normal leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                    {activeLook.title}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Every silhouette is broken into shoppable essentials—balanced by tone, drape,
                    and price.
                  </p>
                </div>

                {/* Piece Selector List */}
                <ul className="space-y-2">
                  {activeLook.pieces.map((piece, idx) => {
                    const isSelected = activePiece.id === piece.id;
                    return (
                      <li key={piece.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedPieceId(piece.id)}
                          className={`flex w-full items-center justify-between gap-3 rounded-[14px] px-4 py-3.5 text-left transition-[background-color,color,box-shadow] duration-200 ${
                            isSelected
                              ? "bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[var(--shadow-soft)]"
                              : "bg-[var(--bg-secondary)]/70 text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                                isSelected
                                  ? "bg-[var(--accent)] text-white"
                                  : "bg-white text-[var(--text-primary)]"
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{piece.name}</p>
                              <p
                                className={`truncate text-xs font-medium ${
                                  isSelected
                                    ? "text-[var(--text-obsidian-muted)]"
                                    : "text-[var(--text-secondary)]"
                                }`}
                              >
                                {piece.brand} · {piece.category}
                              </p>
                            </div>
                          </div>
                          <span className="tabular-nums shrink-0 text-sm font-medium">
                            {piece.price}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Bottom Action */}
                <div className="flex items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                  <div>
                    <span className="block text-[11px] font-medium text-[var(--text-tertiary)]">
                      Complete look estimate
                    </span>
                    <span className="tabular-nums text-lg font-semibold text-[var(--text-primary)]">
                      {activeLook.totalPrice}
                    </span>
                  </div>

                  <Link
                    href={activeLook.href}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-medium text-white shadow-[var(--shadow-accent)] transition-[background-color,box-shadow,transform] hover:bg-[var(--accent-hover)] hover:shadow-[var(--shadow-accent-hover)] active:scale-[0.98]"
                  >
                    Shop Formula
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
