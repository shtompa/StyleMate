"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Info, Sparkles } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { BUDGET_TIERS, FASHION_STYLES, OCCASIONS, PREFERRED_COLORS } from "@/config/taxonomy";
import { OutfitGrid } from "@/features/outfits/components/outfit-grid";
import { useRecommendations } from "@/features/recommendations/hooks/use-recommendations";
import { useQuizStore } from "@/features/style-quiz/stores/quiz-store";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";
import { useHasHydrated } from "@/hooks/use-has-hydrated";

export function RecommendationsView() {
  const hasHydrated = useHasHydrated();
  const answers = useQuizStore((state) => state.answers);
  const toUserPreferences = useQuizStore((state) => state.toUserPreferences);

  useEffect(() => {
    void useQuizStore.persist.rehydrate();
  }, []);

  const preferences = hasHydrated ? toUserPreferences() : null;
  const { data, isLoading, error, refetch } = useRecommendations(preferences, hasHydrated);

  const scoreByOutfitId = new Map((data?.items ?? []).map((item) => [item.outfit.id, item]));
  const styleLabels = (preferences?.styles ?? []).map(
    (id) => FASHION_STYLES.find((s) => s.id === id)?.label ?? id
  );
  const occasionLabels = (preferences?.occasions ?? []).map(
    (id) => OCCASIONS.find((o) => o.id === id)?.label ?? id
  );
  const colorSwatches = (preferences?.preferredColors ?? [])
    .map((id) => PREFERRED_COLORS.find((c) => c.id === id))
    .filter((item): item is (typeof PREFERRED_COLORS)[number] => Boolean(item));
  const budgetLabel = BUDGET_TIERS.find((b) => b.id === answers.budgetTierId)?.label;

  return (
    <PageContainer className="py-10 md:py-14">
      <div className="mb-10 overflow-hidden rounded-[28px] bg-[var(--bg-secondary)] p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-[var(--glass-light)] px-3.5 py-1 text-xs font-medium text-[var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Tailored for you
            </p>
            <h1 className="font-serif text-4xl font-normal tracking-[-0.025em] text-[var(--text-primary)] md:text-6xl">
              Your Style Recommendations
            </h1>
            <p className="max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
              {preferences
                ? `Ranked outfit formulas matched to your ${preferences.category} wardrobe profile.`
                : "Curated looks matched to our signature editorial profiles."}
            </p>
          </div>

          <Link
            href="/style-quiz"
            className="inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-full bg-[var(--text-primary)] px-6 py-3 text-xs font-medium text-[var(--bg-primary)] transition-[background-color,box-shadow] hover:bg-[var(--accent)] hover:shadow-[var(--shadow-accent)]"
          >
            {answers.category ? "Retake Style Quiz" : "Take Style Quiz"}
          </Link>
        </div>

        {/* Style DNA Summary Strip */}
        {preferences ? (
          <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-6">
            <span className="mr-1 text-xs font-medium text-[var(--text-tertiary)]">
              Your Style DNA
            </span>
            {styleLabels.map((label) => (
              <Badge key={label} variant="subtle">
                {label}
              </Badge>
            ))}
            {occasionLabels.map((label) => (
              <Badge key={label} variant="default" className="bg-white/60">
                {label}
              </Badge>
            ))}
            {budgetLabel ? <Badge variant="accent">{budgetLabel}</Badge> : null}
            {colorSwatches.length > 0 ? (
              <div
                role="group"
                className="flex items-center gap-1.5 rounded-full bg-[var(--glass-light)] px-3 py-1"
                aria-label="Selected colors"
              >
                {colorSwatches.map((swatch) => (
                  <span
                    key={swatch.id}
                    title={swatch.label}
                    style={{ backgroundColor: swatch.swatch }}
                    className="h-3.5 w-3.5 rounded-full ring-1 ring-[var(--border-strong)]"
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {hasHydrated && !preferences && !isLoading && !data ? (
        <EmptyState
          title="Complete your Style Quiz"
          description="Answer five quick visual questions about your style, occasions, and budget to receive personalised outfit recommendations."
          actionHref="/style-quiz"
          actionLabel="Start Style Quiz"
        />
      ) : (
        <>
          {data && !data.exactMatches && data.fallbackReason ? (
            <div
              role="status"
              className="mb-8 flex items-start gap-3 rounded-[18px] bg-[var(--accent-soft)]/70 p-4 text-sm text-[var(--text-primary)]"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <p>{data.fallbackReason}</p>
            </div>
          ) : null}

          <OutfitGrid
            columns={4}
            outfits={(data?.items ?? []).map((entry) => entry.outfit)}
            isLoading={!hasHydrated || isLoading}
            error={error ? error.message : null}
            onRetry={() => void refetch()}
            renderWishlistAction={(outfit) => (
              <WishlistButton
                itemId={outfit.id}
                itemType="outfit"
                itemLabel={outfit.name}
                outfit={outfit}
              />
            )}
            renderBadge={(outfit) => {
              const entry = scoreByOutfitId.get(outfit.id);
              if (!entry) return null;
              return (
                <Badge variant="glass" className="tabular-nums font-semibold text-[var(--accent)]">
                  {entry.matchScore}% match
                </Badge>
              );
            }}
          />
        </>
      )}
    </PageContainer>
  );
}
