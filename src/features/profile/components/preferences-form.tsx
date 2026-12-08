"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
  onSave,
}: {
  initialPreferences: UserPreferences;
  isSaving: boolean;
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
      className="space-y-8 border border-[var(--border)] bg-[var(--bg-secondary)] p-6 sm:p-8"
    >
      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
          Category
        </legend>
        <div className="flex gap-3">
          {FASHION_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={`border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] ${
                category === item.id
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]"
                  : "border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
          Preferred Styles
        </legend>
        <div className="flex flex-wrap gap-2">
          {FASHION_STYLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStyles((prev) => toggleInList(prev, item.id))}
              className={`border px-3.5 py-2 text-xs font-medium ${
                styles.includes(item.id)
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg-primary)]"
                  : "border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
          Preferred Occasions
        </legend>
        <div className="flex flex-wrap gap-2">
          {OCCASIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOccasions((prev) => toggleInList(prev, item.id))}
              className={`border px-3.5 py-2 text-xs font-medium ${
                occasions.includes(item.id)
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg-primary)]"
                  : "border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
          Budget Range
        </legend>
        <div className="flex flex-wrap gap-2">
          {BUDGET_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setTierId(tier.id)}
              className={`border px-3.5 py-2 text-xs font-medium ${
                tierId === tier.id
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]"
                  : "border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
          Preferred Colours
        </legend>
        <div className="flex flex-wrap gap-2">
          {PREFERRED_COLORS.map((color) => (
            <button
              key={color.id}
              type="button"
              onClick={() => setColors((prev) => toggleInList(prev, color.id))}
              className={`border px-3.5 py-2 text-xs font-medium ${
                colors.includes(color.id)
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg-primary)]"
                  : "border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
              }`}
            >
              {color.label}
            </button>
          ))}
        </div>
      </fieldset>

      <Button type="submit" disabled={isSaving}>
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
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)] hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Profile
          </Link>
        </div>

        <h1 className="mb-6 font-serif text-4xl font-medium text-[var(--text-primary)]">
          Manage Style Preferences
        </h1>

        {preferencesQuery.isLoading ? (
          <div aria-busy="true" className="space-y-4">
            <Skeleton className="h-64 w-full" />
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
            onSave={async (prefs) => {
              await updatePreferencesMutation.mutateAsync(prefs);
            }}
          />
        )}
      </div>
    </PageContainer>
  );
}
