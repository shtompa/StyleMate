"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import {
  BUDGET_TIERS,
  FASHION_CATEGORIES,
  FASHION_STYLES,
  OCCASIONS,
  PREFERRED_COLORS,
} from "@/config/taxonomy";
import { validateQuizStep } from "@/features/style-quiz/schemas/quiz.schema";
import { useQuizStore } from "@/features/style-quiz/stores/quiz-store";

const STEP_META = [
  { number: 1, title: "Select Your Category", subtitle: "Who are we styling for today?" },
  {
    number: 2,
    title: "Choose Your Preferred Fashion Styles",
    subtitle: "Select all aesthetics that resonate with your wardrobe.",
  },
  {
    number: 3,
    title: "Select Your Preferred Occasions",
    subtitle: "Where will you wear these outfits most?",
  },
  {
    number: 4,
    title: "Select Your Target Budget",
    subtitle: "Choose an estimated total outfit budget range.",
  },
  {
    number: 5,
    title: "Select Preferred Colours",
    subtitle: "Pick the tones you reach for most often.",
  },
] as const;

export function QuizWizard() {
  const router = useRouter();
  const [validationError, setValidationError] = useState<string | null>(null);

  const step = useQuizStore((state) => state.step);
  const answers = useQuizStore((state) => state.answers);
  const setStep = useQuizStore((state) => state.setStep);
  const setCategory = useQuizStore((state) => state.setCategory);
  const toggleStyle = useQuizStore((state) => state.toggleStyle);
  const toggleOccasion = useQuizStore((state) => state.toggleOccasion);
  const setBudgetTier = useQuizStore((state) => state.setBudgetTier);
  const toggleColor = useQuizStore((state) => state.toggleColor);

  useEffect(() => {
    void useQuizStore.persist.rehydrate();
  }, []);

  const currentMeta = STEP_META[step - 1] ?? STEP_META[0];
  const progressPercent = (step / 5) * 100;

  function handleNext() {
    const error = validateQuizStep(step, answers);
    if (error) {
      setValidationError(error);
      return;
    }
    setValidationError(null);
    if (step < 5) {
      setStep(step + 1);
    } else {
      router.push("/recommendations");
    }
  }

  function handleBack() {
    setValidationError(null);
    if (step > 1) {
      setStep(step - 1);
    }
  }

  return (
    <PageContainer className="py-10 md:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
            <span>Step {step} of 5</span>
            <span>{Math.round(progressPercent)}% Complete</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={5}
            aria-label="Style quiz progress"
            className="h-1 w-full bg-[var(--border)]"
          >
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="border border-[var(--border)] bg-[var(--bg-secondary)] p-6 sm:p-10">
          <h1 className="font-serif text-3xl font-medium text-[var(--text-primary)] sm:text-4xl">
            {currentMeta.title}
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{currentMeta.subtitle}</p>

          {validationError ? (
            <p
              role="alert"
              className="mt-4 border border-[var(--accent)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm font-medium text-[var(--accent)]"
            >
              {validationError}
            </p>
          ) : null}

          <div className="mt-8 overflow-hidden">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 1 ? (
                <fieldset className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <legend className="sr-only">Category</legend>
                  {FASHION_CATEGORIES.map((category) => {
                    const checked = answers.category === category.id;
                    return (
                      <label
                        key={category.id}
                        className={`flex cursor-pointer items-center justify-between border p-5 transition-colors ${
                          checked
                            ? "border-[var(--accent)] bg-[var(--bg-primary)]"
                            : "border-[var(--border)] bg-[var(--bg-primary)] hover:border-[var(--text-primary)]"
                        }`}
                      >
                        <span className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                          {category.label}
                        </span>
                        <input
                          type="radio"
                          name="quiz-category"
                          value={category.id}
                          checked={checked}
                          onChange={() => {
                            setCategory(category.id);
                            setValidationError(null);
                          }}
                          className="h-4 w-4 accent-[var(--accent)]"
                        />
                      </label>
                    );
                  })}
                </fieldset>
              ) : null}

              {step === 2 ? (
                <fieldset className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <legend className="sr-only">Preferred Fashion Styles</legend>
                  {FASHION_STYLES.map((style) => {
                    const checked = answers.styles.includes(style.id);
                    return (
                      <label
                        key={style.id}
                        className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 transition-colors ${
                          checked
                            ? "border-[var(--accent)] bg-[var(--bg-primary)]"
                            : "border-[var(--border)] bg-[var(--bg-primary)] hover:border-[var(--text-primary)]"
                        }`}
                      >
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {style.label}
                        </span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            toggleStyle(style.id);
                            setValidationError(null);
                          }}
                          className="h-4 w-4 accent-[var(--accent)]"
                        />
                      </label>
                    );
                  })}
                </fieldset>
              ) : null}

              {step === 3 ? (
                <fieldset className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <legend className="sr-only">Preferred Occasions</legend>
                  {OCCASIONS.map((occasion) => {
                    const checked = answers.occasions.includes(occasion.id);
                    return (
                      <label
                        key={occasion.id}
                        className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 transition-colors ${
                          checked
                            ? "border-[var(--accent)] bg-[var(--bg-primary)]"
                            : "border-[var(--border)] bg-[var(--bg-primary)] hover:border-[var(--text-primary)]"
                        }`}
                      >
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {occasion.label}
                        </span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            toggleOccasion(occasion.id);
                            setValidationError(null);
                          }}
                          className="h-4 w-4 accent-[var(--accent)]"
                        />
                      </label>
                    );
                  })}
                </fieldset>
              ) : null}

              {step === 4 ? (
                <fieldset className="grid grid-cols-1 gap-3">
                  <legend className="sr-only">Target Outfit Budget</legend>
                  {BUDGET_TIERS.map((tier) => {
                    const checked = answers.budgetTierId === tier.id;
                    return (
                      <label
                        key={tier.id}
                        className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 transition-colors ${
                          checked
                            ? "border-[var(--accent)] bg-[var(--bg-primary)]"
                            : "border-[var(--border)] bg-[var(--bg-primary)] hover:border-[var(--text-primary)]"
                        }`}
                      >
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {tier.label}
                        </span>
                        <input
                          type="radio"
                          name="quiz-budget"
                          value={tier.id}
                          checked={checked}
                          onChange={() => {
                            setBudgetTier(tier.id);
                            setValidationError(null);
                          }}
                          className="h-4 w-4 accent-[var(--accent)]"
                        />
                      </label>
                    );
                  })}
                </fieldset>
              ) : null}

              {step === 5 ? (
                <fieldset className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <legend className="sr-only">Preferred Colours</legend>
                  {PREFERRED_COLORS.map((color) => {
                    const checked = answers.preferredColors.includes(color.id);
                    return (
                      <label
                        key={color.id}
                        className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 transition-colors ${
                          checked
                            ? "border-[var(--accent)] bg-[var(--bg-primary)]"
                            : "border-[var(--border)] bg-[var(--bg-primary)] hover:border-[var(--text-primary)]"
                        }`}
                      >
                        <span className="flex items-center gap-3 text-sm font-medium text-[var(--text-primary)]">
                          <span
                            className="h-4 w-4 border border-[var(--border)]"
                            style={{ backgroundColor: color.swatch }}
                            aria-hidden="true"
                          />
                          {color.label}
                        </span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            toggleColor(color.id);
                            setValidationError(null);
                          }}
                          className="h-4 w-4 accent-[var(--accent)]"
                        />
                      </label>
                    );
                  })}
                </fieldset>
              ) : null}
            </motion.div>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-[var(--border)] pt-6">
            <Button variant="outline" onClick={handleBack} disabled={step === 1}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </Button>

            <Button variant="primary" onClick={handleNext}>
              {step === 5 ? (
                <>
                  See My Recommendations
                  <Check className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
