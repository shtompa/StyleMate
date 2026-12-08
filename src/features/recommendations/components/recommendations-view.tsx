"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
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

  return (
    <PageContainer className="py-10 md:py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
            Tailored For You
          </p>
          <h1 className="font-serif text-4xl font-medium text-[var(--text-primary)]">
            Your Style Recommendations
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {preferences
              ? `Curated for ${preferences.category} across ${preferences.styles.join(", ")} looks.`
              : "Curated looks matched to our signature editorial profiles."}
          </p>
        </div>

        <Link
          href="/style-quiz"
          className="w-fit border border-[var(--text-primary)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
        >
          {answers.category ? "Retake Style Quiz" : "Take Style Quiz"}
        </Link>
      </div>

      {hasHydrated && !preferences && !isLoading && !data ? (
        <EmptyState
          title="Complete your Style Quiz"
          description="Answer five quick questions about your style, occasions, and budget to receive personalised outfit recommendations."
          actionHref="/style-quiz"
          actionLabel="Start Style Quiz"
        />
      ) : (
        <>
          {data && !data.exactMatches && data.fallbackReason ? (
            <div
              role="status"
              className="mb-8 flex items-start gap-3 border border-[var(--border)] bg-[var(--bg-secondary)] p-4 text-sm text-[var(--text-primary)]"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <p>{data.fallbackReason}</p>
            </div>
          ) : null}

          <OutfitGrid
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
              return <Badge variant="accent">{entry.matchScore}% Match</Badge>;
            }}
          />
        </>
      )}
    </PageContainer>
  );
}
