import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { RevealBlock } from "@/components/motion/motion-primitives";
import { SafeImage } from "@/components/shared/safe-image";

export function StyleQuizTeaser() {
  return (
    <section className="pb-20 pt-4 md:pb-28">
      <PageContainer>
        <RevealBlock>
          <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[28px] bg-[var(--bg-secondary)] p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="space-y-5 lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Takes 30 seconds · No account required
              </p>
              <h2 className="font-serif text-4xl font-normal leading-[1.02] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl md:text-6xl">
                Find your personal <span className="italic text-[var(--accent)]">style DNA.</span>
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Pick the aesthetics, occasions, budget, and tones you reach for most—we&apos;ll rank
                complete curated outfits tailored directly to your wardrobe.
              </p>
              <div className="pt-2">
                <Link
                  href="/style-quiz"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--text-primary)] px-8 py-3.5 text-sm font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow,transform] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)] active:scale-[0.98]"
                >
                  Start Style Quiz
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Overlapping tilted editorial preview deck */}
            <div className="relative mx-auto flex h-[300px] w-full max-w-md items-center justify-center sm:h-[360px] lg:col-span-6">
              <div className="absolute left-2 w-[44%] -rotate-6 overflow-hidden rounded-[18px] shadow-[var(--shadow-float)] transition-transform duration-500 hover:-rotate-3 sm:left-4">
                <SafeImage
                  src="/images/outfits/chanderi-festive-grace.jpg"
                  alt=""
                  width={360}
                  height={480}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <div className="relative z-10 w-[48%] overflow-hidden rounded-[18px] shadow-[var(--shadow-overlay)]">
                <SafeImage
                  src="/images/outfits/riviera-linen-atelier.jpg"
                  alt=""
                  width={420}
                  height={560}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <div className="absolute right-2 w-[44%] rotate-6 overflow-hidden rounded-[18px] shadow-[var(--shadow-float)] transition-transform duration-500 hover:rotate-3 sm:right-4">
                <SafeImage
                  src="/images/outfits/urban-utility-streetwear.jpg"
                  alt=""
                  width={360}
                  height={480}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </RevealBlock>
      </PageContainer>
    </section>
  );
}
