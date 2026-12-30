"use client";

import {
  BUDGET_TIERS,
  FASHION_CATEGORIES,
  FASHION_STYLES,
  OCCASIONS,
  SEASONS,
  type FashionCategory,
  type FashionStyle,
  type Occasion,
  type Season,
} from "@/config/taxonomy";
import { Button } from "@/components/ui/button";
import type { ExploreFilterState } from "@/features/outfits/hooks/use-explore-filters";

interface OutfitFiltersProps {
  filters: ExploreFilterState;
  onCategoryChange: (value?: FashionCategory) => void;
  onStyleChange: (value?: FashionStyle) => void;
  onOccasionChange: (value?: Occasion) => void;
  onSeasonChange: (value?: Season) => void;
  onBudgetChange: (value?: string) => void;
  onClearAll: () => void;
}

interface FilterGroupProps {
  title: string;
  options: ReadonlyArray<{ id: string; label: string }>;
  selectedId?: string;
  onSelect: (id: string) => void;
}

function FilterGroup({ title, options, selectedId, onSelect }: FilterGroupProps) {
  return (
    <fieldset className="border-b border-[var(--border)] pb-5 last:border-b-0">
      <legend className="mb-3 text-xs font-medium text-[var(--text-secondary)]">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = selectedId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(opt.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium transition-[background-color,color,box-shadow] duration-200 ${
                isActive
                  ? "bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[var(--shadow-soft)]"
                  : "bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--border-strong)]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function OutfitFilters({
  filters,
  onCategoryChange,
  onStyleChange,
  onOccasionChange,
  onSeasonChange,
  onBudgetChange,
  onClearAll,
}: OutfitFiltersProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-medium text-[var(--text-tertiary)]">Refine archive</span>
        <Button variant="ghost" size="sm" onClick={onClearAll}>
          Clear All
        </Button>
      </div>

      <FilterGroup
        title="Category"
        options={FASHION_CATEGORIES}
        selectedId={filters.category}
        onSelect={(id) => onCategoryChange(id as FashionCategory)}
      />

      <FilterGroup
        title="Style Aesthetic"
        options={FASHION_STYLES}
        selectedId={filters.style}
        onSelect={(id) => onStyleChange(id as FashionStyle)}
      />

      <FilterGroup
        title="Occasion"
        options={OCCASIONS}
        selectedId={filters.occasion}
        onSelect={(id) => onOccasionChange(id as Occasion)}
      />

      <FilterGroup
        title="Season"
        options={SEASONS}
        selectedId={filters.season}
        onSelect={(id) => onSeasonChange(id as Season)}
      />

      <FilterGroup
        title="Budget"
        options={BUDGET_TIERS.map((tier) => ({ id: tier.id, label: tier.label }))}
        selectedId={filters.budgetTierId}
        onSelect={(id) => onBudgetChange(id)}
      />
    </div>
  );
}
