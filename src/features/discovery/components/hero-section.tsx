"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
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
  tabLabel: string;
  seasonTag: string;
  title: string;
  href: string;
  image: string;
  alt: string;
  pieces: HeroPiece[];
}

const HERO_LOOKS: HeroLook[] = [
  {
    id: "linen-tailoring",
    tabLabel: "01 · Linen Tailoring",
    seasonTag: "Look 01 · Architectural Neutrals",
    title: "Linen Summer Tailoring",
    href: "/outfits/linen-summer-tailoring",
    image: "/images/outfits/hero-editorial.jpg",
    alt: "Editorial lookbook featuring layered tailored neutrals in ivory linen and camel wool",
    pieces: [
      {
        id: "shirt",
        name: "Relaxed European Linen Shirt",
        brand: "Massimo Dutti",
        category: "Topwear",
        price: "₹2,990",
        x: 52,
        y: 34,
      },
      {
        id: "trousers",
        name: "Single-Pleat Cotton Chinos",
        brand: "Andamen",
        category: "Bottomwear",
        price: "₹3,490",
        x: 48,
        y: 62,
      },
      {
        id: "loafers",
        name: "Unlined Suede Penny Loafers",
        brand: "Aldo Studio",
        category: "Footwear",
        price: "₹5,490",
        x: 54,
        y: 86,
      },
    ],
  },
  {
    id: "riviera-atelier",
    tabLabel: "02 · Riviera Atelier",
    seasonTag: "Look 02 · Quiet Luxury",
    title: "Riviera Linen Atelier",
    href: "/outfits/riviera-linen-atelier",
    image: "/images/outfits/riviera-linen-atelier.jpg",
    alt: "Riviera Linen Atelier women's tailored cream vest and wide-leg trousers",
    pieces: [
      {
        id: "vest",
        name: "Sculpted Linen Waistcoat",
        brand: "Nicobar",
        category: "Topwear",
        price: "₹3,800",
        x: 50,
        y: 32,
      },
      {
        id: "palazzo",
        name: "Wide-Leg Ecru Linen Trousers",
        brand: "Zara",
        category: "Bottomwear",
        price: "₹4,290",
        x: 47,
        y: 60,
      },
      {
        id: "sandals",
        name: "Minimal Leather Slide Sandals",
        brand: "Charles & Keith",
        category: "Footwear",
        price: "₹4,499",
        x: 52,
        y: 87,
      },
    ],
  },
  {
    id: "terracotta-edit",
    tabLabel: "03 · Terracotta Edit",
    seasonTag: "Look 03 · Smart Casual",
    title: "Terracotta Overshirt Edit",
    href: "/outfits/terracotta-overshirt-edit",
    image: "/images/outfits/terracotta-overshirt-edit.jpg",
    alt: "Terracotta utility overshirt layered over crisp ecru knitwear",
    pieces: [
      {
        id: "overshirt",
        name: "Brushed Twill Utility Overshirt",
        brand: "Muji Labo",
        category: "Outerwear",
        price: "₹4,990",
        x: 50,
        y: 30,
      },
      {
        id: "tee",
        name: "Heavyweight Supima Rib Tee",
        brand: "Uniqlo U",
        category: "Topwear",
        price: "₹1,490",
        x: 54,
        y: 44,
      },
      {
        id: "denim",
        name: "Straight Selvedge Ecru Denim",
        brand: "Levi's Vintage",
        category: "Bottomwear",
        price: "₹4,799",
        x: 48,
        y: 68,
      },
    ],
  },
];

export function HeroSection() {
  const [activeLookIndex, setActiveLookIndex] = useState(0);
  const [selectedPieceId, setSelectedPieceId] = useState<string>(HERO_LOOKS[0].pieces[0].id);

  const activeLook = HERO_LOOKS[activeLookIndex] ?? HERO_LOOKS[0];
  const activePiece =
    activeLook.pieces.find((piece) => piece.id === selectedPieceId) ?? activeLook.pieces[0];

  function handleSelectLook(index: number) {
    setActiveLookIndex(index);
    setSelectedPieceId(HERO_LOOKS[index].pieces[0].id);
  }

  return (
    <section className="bg-[var(--bg-obsidian)] py-12 text-[var(--text-obsidian)] md:py-20">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-7 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--accent-obsidian)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-obsidian)]">
                Season 04 · Kinetic Lookbook
              </p>
            </div>

            <h1 className="font-serif text-4xl font-normal leading-[1.04] tracking-[-0.02em] text-[var(--text-obsidian)] sm:text-5xl md:text-[62px]">
              Dress the Silhouette,{" "}
              <span className="italic text-[var(--accent-obsidian)]">Not Just the Piece.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--text-obsidian-muted)] md:text-lg">
              An outfit-first discovery atelier. Tap any garment pin in the lookbook to inspect
              proportion, palette, and direct brand sourcing before building your own capsule.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 border border-[var(--accent-obsidian)] bg-[var(--accent)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Explore Outfits
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/style-quiz"
                className="inline-flex items-center gap-2 border border-[var(--border-obsidian)] bg-[var(--bg-obsidian-card)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-obsidian)] transition-colors hover:border-[var(--text-obsidian)]"
              >
                <Sparkles
                  className="h-3.5 w-3.5 text-[var(--accent-obsidian)]"
                  aria-hidden="true"
                />
                Take Style Quiz
              </Link>
            </div>

            <div className="border-t border-[var(--border-obsidian)] pt-6">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-obsidian-muted)]">
                Switch Editorial Plate
              </p>
              <div
                className="flex flex-wrap gap-2"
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
                      className={`border px-3.5 py-2 text-xs font-medium tracking-[0.06em] transition-colors ${
                        isSelected
                          ? "border-[var(--accent-obsidian)] bg-[var(--bg-obsidian-card)] text-[var(--text-obsidian)]"
                          : "border-[var(--border-obsidian)] bg-transparent text-[var(--text-obsidian-muted)] hover:border-[var(--text-obsidian-muted)] hover:text-[var(--text-obsidian)]"
                      }`}
                    >
                      {look.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-lg lg:ml-auto">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border-obsidian)] bg-[var(--bg-obsidian-card)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLook.id}
                    initial={{ opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <SafeImage
                      src={activeLook.image}
                      alt={activeLook.alt}
                      width={600}
                      height={800}
                      priority={activeLookIndex === 0}
                      fetchPriority={activeLookIndex === 0 ? "high" : undefined}
                      sizes="(max-width: 1024px) 100vw, 512px"
                      className="h-full w-full object-cover"
                    />

                    {activeLook.pieces.map((piece, idx) => {
                      const isActivePin = activePiece.id === piece.id;
                      return (
                        <button
                          key={piece.id}
                          type="button"
                          onClick={() => setSelectedPieceId(piece.id)}
                          aria-pressed={isActivePin}
                          style={{ left: `${piece.x}%`, top: `${piece.y}%` }}
                          className="group absolute -translate-x-1/2 -translate-y-1/2 p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-obsidian)]"
                        >
                          <span
                            className={`relative flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-semibold transition-transform duration-200 group-hover:scale-110 ${
                              isActivePin
                                ? "border-[var(--accent-obsidian)] bg-[var(--accent)] text-[var(--bg-primary)] shadow-md"
                                : "border-[var(--text-obsidian)]/80 bg-[var(--bg-obsidian)]/85 text-[var(--text-obsidian)]"
                            }`}
                          >
                            {isActivePin ? (
                              <span
                                className="hotspot-ring pointer-events-none absolute inset-0 rounded-full border border-[var(--accent-obsidian)]"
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
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="w-full border border-t-0 border-[var(--border-obsidian)] bg-[var(--bg-obsidian-card)] p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-obsidian)] pb-2.5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-obsidian)]">
                      Look Breakdown · {activeLook.title}
                    </span>
                  </div>
                  <Link
                    href={activeLook.href}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-obsidian)] transition-colors hover:text-[var(--accent-obsidian)]"
                  >
                    Shop Formula
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <ul className="space-y-1.5 text-xs">
                  {activeLook.pieces.map((piece, idx) => {
                    const isSelected = activePiece.id === piece.id;
                    return (
                      <li key={piece.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedPieceId(piece.id)}
                          className={`flex w-full items-center justify-between px-2.5 py-2 text-left transition-colors ${
                            isSelected
                              ? "border border-[var(--accent-obsidian)] bg-[var(--bg-obsidian)] text-[var(--text-obsidian)]"
                              : "border border-transparent text-[var(--text-obsidian-muted)] hover:bg-[var(--bg-obsidian)]/60 hover:text-[var(--text-obsidian)]"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="font-mono text-[10px] text-[var(--accent-obsidian)]">
                              0{idx + 1}
                            </span>
                            <span className="font-medium text-[var(--text-obsidian)]">
                              {piece.name}
                            </span>
                            <span className="hidden text-[11px] text-[var(--text-obsidian-muted)] sm:inline">
                              · {piece.brand}
                            </span>
                          </span>
                          <span className="font-medium text-[var(--text-obsidian)]">
                            {piece.price}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
