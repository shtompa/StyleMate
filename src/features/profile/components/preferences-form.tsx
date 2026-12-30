"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/error-state";
import {
  BUDGET_TIERS,
  FASHION_CATEGORIES,
  FASHION_STYLES,
  OCCASIONS,
  PREFERRED_COLORS,
  getBudgetTierById,
  type FashionCategory,
  type FashionStyle,
  type Occasion,
  type PreferredColor,
} from "@/config/taxonomy";
import { useProfile } from "@/features/profile/hooks/use-profile";
import type { UserPreferences } from "@/types/domain";

function PreferencesEditor({
  initialPreferences,
  isSaving,
  errorMessage,
  onSave,
}: {
  initialPreferences: UserPreferences;
  isSaving: boolean;
  errorMessage?: string;
  onSave: (prefs: UserPreferences) => Promise<void>;
}) {
  const [category, setCategory] = useState<FashionCategory>(initialPreferences.category);
  const [styles, setStyles] = useState<FashionStyle[]>(initialPreferences.styles);
  const [occasions, setOccasions] = useState<Occasion[]>(initialPreferences.occasions);
  const [tierId, setTierId] = useState<string>(initialPreferences.budget.tierId);
  const [colors, setColors] = useState<PreferredColor[]>(initialPreferences.preferredColors);

  function toggleInList<T extends string>(list: T[], item: T): T[] {
    return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const tier = getBudgetTierById(tierId) ?? BUDGET_TIERS[2];
    await onSave({
      category,
      styles: styles.length > 0 ? styles : ["minimalist"],
      occasions: occasions.length > 0 ? occasions : ["everyday"],
      budget: { min: tier.min, max: tier.max, tierId: tier.id },
      preferredColors: colors.length > 0 ? colors : ["any"],
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-[24px] bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-soft)] sm:p-9"
    >
      {errorMessage ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-[14px] bg-[var(--accent-soft)] px-4 py-3 text-sm font-medium text-[var(--accent)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            <span className="font-semibold">Error: </span>
            {errorMessage}
          </span>
        </p>
      ) : null}

      <fieldset>
        <legend className="mb-3 text-xs font-medium text-[var(--text-secondary)]">Category</legend>
        <div className="flex flex-wrap gap-2.5">
          {FASHION_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-medium transition-colors ${
                category === item.id
                  ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                  : "bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--border-strong)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-medium text-[var(--text-secondary)]">
          Preferred Styles
        </legend>
        <div className="flex flex-wrap gap-2">
          {FASHION_STYLES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={styles.includes(item.id)}
              onClick={() => setStyles((prev) => toggleInList(prev, item.id))}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-[background-color,color,box-shadow] ${
                styles.includes(item.id)
                  ? "bg-[var(--accent)] text-white shadow-[var(--shadow-accent)]"
                  : "bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--border-strong)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-medium text-[var(--text-secondary)]">
          Preferred Occasions
        </legend>
        <div className="flex flex-wrap gap-2">
          {OCCASIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={occasions.includes(item.id)}
              onClick={() => setOccasions((prev) => toggleInList(prev, item.id))}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-[background-color,color,box-shadow] ${
                occasions.includes(item.id)
                  ? "bg-[var(--accent)] text-white shadow-[var(--shadow-accent)]"
                  : "bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--border-strong)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-medium text-[var(--text-secondary)]">
          Budget Range
        </legend>
        <div className="flex flex-wrap gap-2">
          {BUDGET_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              aria-pressed={tierId === tier.id}
              onClick={() => setTierId(tier.id)}
              className={`tabular-nums shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                tierId === tier.id
                  ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                  : "bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--border-strong)]"
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-medium text-[var(--text-secondary)]">
          Preferred Colours
        </legend>
        <div className="flex flex-wrap gap-2">
          {PREFERRED_COLORS.map((color) => (
            <button
              key={color.id}
              type="button"
              aria-pressed={colors.includes(color.id)}
              onClick={() => setColors((prev) => toggleInList(prev, color.id))}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-[background-color,color,box-shadow] ${
                colors.includes(color.id)
                  ? "bg-[var(--accent)] text-white shadow-[var(--shadow-accent)]"
                  : "bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--border-strong)]"
              }`}
            >
              <span
                className="h-3.5 w-3.5 rounded-full ring-1 ring-[var(--border-strong)]"
                style={{ backgroundColor: color.swatch }}
                aria-hidden="true"
              />
              {color.label}
            </button>
          ))}
        </div>
      </fieldset>

      <Button type="submit" size="lg" disabled={isSaving}>
        {isSaving ? "Saving..." : "Save Preferences"}
      </Button>
    </form>
  );
}

export function PreferencesForm() {
  const { preferencesQuery, updatePreferencesMutation } = useProfile();

  return (
    <PageContainer className="py-10 md:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <Link
            href="/profile"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Profile
          </Link>
        </div>

        <h1 className="mb-6 font-serif text-4xl font-normal tracking-[-0.02em] text-[var(--text-primary)] md:text-5xl">
          Manage Style Preferences
        </h1>

        {preferencesQuery.isLoading ? (
          <div aria-busy="true" className="space-y-4">
            <Skeleton className="h-64 w-full rounded-[24px]" />
          </div>
        ) : preferencesQuery.error || !preferencesQuery.data ? (
          <ErrorState
            message={preferencesQuery.error?.message ?? "Unable to load preferences."}
            onRetry={() => void preferencesQuery.refetch()}
          />
        ) : (
          <PreferencesEditor
            initialPreferences={preferencesQuery.data}
            isSaving={updatePreferencesMutation.isPending}
            errorMessage={updatePreferencesMutation.error?.message}
            onSave={async (prefs) => {
              await updatePreferencesMutation.mutateAsync(prefs);
            }}
          />
        )}
      </div>
    </PageContainer>
  );
}
