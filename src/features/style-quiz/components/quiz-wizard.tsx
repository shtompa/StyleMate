"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { AlertCircle, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/shared/safe-image";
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
    subtitle: "Tap every aesthetic that matches your instinct.",
  },
  {
    number: 3,
    title: "Select Your Preferred Occasions",
    subtitle: "Where will you wear these looks most often?",
  },
  {
    number: 4,
    title: "Select Your Target Budget",
    subtitle: "Choose a comfortable total outfit estimate.",
  },
  {
    number: 5,
    title: "Select Preferred Colours",
    subtitle: "Pick the tones you naturally reach for.",
  },
] as const;

const CATEGORY_IMAGES: Record<(typeof FASHION_CATEGORIES)[number]["id"], string> = {
  men: "/images/outfits/linen-summer-tailoring.jpg",
  women: "/images/outfits/riviera-linen-atelier.jpg",
};

const STYLE_IMAGES: Record<(typeof FASHION_STYLES)[number]["id"], string> = {
  casual: "/images/outfits/weekend-minimal-essentials.jpg",
  "smart-casual": "/images/outfits/terracotta-overshirt-edit.jpg",
  formal: "/images/outfits/boardroom-oxford-precision.jpg",
  streetwear: "/images/outfits/urban-utility-streetwear.jpg",
  minimalist: "/images/outfits/monochrome-gallery-knit.jpg",
  "old-money": "/images/outfits/riviera-linen-atelier.jpg",
  traditional: "/images/outfits/chanderi-festive-grace.jpg",
};

const OCCASION_IMAGES: Record<(typeof OCCASIONS)[number]["id"], string> = {
  everyday: "/images/outfits/weekend-minimal-essentials.jpg",
  office: "/images/outfits/boardroom-oxford-precision.jpg",
  "date-night": "/images/outfits/midnight-silk-slip-edit.jpg",
  party: "/images/outfits/terracotta-overshirt-edit.jpg",
  wedding: "/images/outfits/heritage-bandhgala-evening.jpg",
  travel: "/images/outfits/monsoon-commute-capsule.jpg",
};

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
      <div className="mx-auto max-w-4xl">
        {/* Minimal Progress Header */}
        <div className="mb-8 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span className="tabular-nums">Step {step} of 5</span>
            <span className="tabular-nums">{Math.round(progressPercent)}% complete</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={5}
            aria-label="Style quiz progress"
            className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-secondary)]"
          >
            <motion.div
              className="h-full origin-left rounded-full bg-[var(--accent)]"
              initial={false}
              animate={{ scaleX: progressPercent / 100 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        {/* Quiz Stage */}
        <div className="rounded-[28px] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-float)] sm:p-10">
          <div className="max-w-xl">
            <h1 className="font-serif text-3xl font-normal leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
              {currentMeta.title}
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
              {currentMeta.subtitle}
            </p>
          </div>

          {validationError ? (
            <p
              id="quiz-step-error"
              role="alert"
              className="mt-5 flex items-center gap-2 rounded-[14px] bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-medium text-[var(--accent)]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-semibold">Error: </span>
                {validationError}
              </span>
            </p>
          ) : null}

          <div className="mt-8 overflow-hidden p-1">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Step 1: Visual Category Cards */}
              {step === 1 ? (
                <fieldset
                  aria-describedby={validationError ? "quiz-step-error" : undefined}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                  <legend className="sr-only">Category</legend>
                  {FASHION_CATEGORIES.map((category) => {
                    const checked = answers.category === category.id;
                    return (
                      <label
                        key={category.id}
                        className={`group relative cursor-pointer overflow-hidden rounded-[20px] transition-[box-shadow] duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)] ${
                          checked
                            ? "ring-2 ring-[var(--accent)] shadow-[var(--shadow-accent)]"
                            : "ring-1 ring-[var(--border)] hover:ring-[var(--text-primary)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="quiz-category"
                          value={category.id}
                          checked={checked}
                          onChange={() => {
                            setCategory(category.id);
                            setValidationError(null);
                          }}
                          className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        />
                        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-secondary)]">
                          <SafeImage
                            src={CATEGORY_IMAGES[category.id]}
                            alt=""
                            width={520}
                            height={650}
                            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                          <div aria-hidden="true" className="scrim-card-bottom absolute inset-0" />
                          <div className="absolute right-4 top-4">
                            <span
                              className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-[background-color,color,transform] ${
                                checked
                                  ? "scale-105 bg-[var(--accent)] text-white"
                                  : "bg-[var(--glass-light)] text-transparent"
                              }`}
                            >
                              <Check className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </div>
                          <span className="absolute bottom-5 left-5 font-serif text-4xl font-normal text-white">
                            {category.label}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </fieldset>
              ) : null}

              {/* Step 2: Visual Style Aesthetic Cards */}
              {step === 2 ? (
                <fieldset
                  aria-describedby={validationError ? "quiz-step-error" : undefined}
                  className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
                >
                  <legend className="sr-only">Preferred Fashion Styles</legend>
                  {FASHION_STYLES.map((style) => {
                    const checked = answers.styles.includes(style.id);
                    return (
                      <label
                        key={style.id}
                        className={`group relative cursor-pointer overflow-hidden rounded-[18px] transition-[box-shadow] duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)] ${
                          checked
                            ? "ring-2 ring-[var(--accent)] shadow-[var(--shadow-accent)]"
                            : "ring-1 ring-[var(--border)] hover:ring-[var(--text-primary)]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            toggleStyle(style.id);
                            setValidationError(null);
                          }}
                          className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        />
                        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-secondary)]">
                          <SafeImage
                            src={STYLE_IMAGES[style.id]}
                            alt=""
                            width={320}
                            height={426}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                          />
                          <div aria-hidden="true" className="scrim-card-bottom absolute inset-0" />
                          <span
                            className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-md transition-[background-color,color] ${
                              checked
                                ? "bg-[var(--accent)] text-white"
                                : "bg-[var(--glass-light)] text-transparent"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="absolute inset-x-3 bottom-3 text-sm font-medium text-white">
                            {style.label}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </fieldset>
              ) : null}

              {/* Step 3: Visual Occasion Cards */}
              {step === 3 ? (
                <fieldset
                  aria-describedby={validationError ? "quiz-step-error" : undefined}
                  className="grid grid-cols-2 gap-4 sm:grid-cols-3"
                >
                  <legend className="sr-only">Preferred Occasions</legend>
                  {OCCASIONS.map((occasion) => {
                    const checked = answers.occasions.includes(occasion.id);
                    return (
                      <label
                        key={occasion.id}
                        className={`group relative cursor-pointer overflow-hidden rounded-[18px] transition-[box-shadow] duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)] ${
                          checked
                            ? "ring-2 ring-[var(--accent)] shadow-[var(--shadow-accent)]"
                            : "ring-1 ring-[var(--border)] hover:ring-[var(--text-primary)]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            toggleOccasion(occasion.id);
                            setValidationError(null);
                          }}
                          className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        />
                        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-secondary)]">
                          <SafeImage
                            src={OCCASION_IMAGES[occasion.id]}
                            alt=""
                            width={400}
                            height={300}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                          />
                          <div aria-hidden="true" className="scrim-card-bottom absolute inset-0" />
                          <span
                            className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-md transition-[background-color,color] ${
                              checked
                                ? "bg-[var(--accent)] text-white"
                                : "bg-[var(--glass-light)] text-transparent"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="absolute inset-x-3 bottom-3 text-sm font-medium text-white">
                            {occasion.label}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </fieldset>
              ) : null}

              {/* Step 4: Clean Pill Budget Selector */}
              {step === 4 ? (
                <fieldset
                  aria-describedby={validationError ? "quiz-step-error" : undefined}
                  className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  <legend className="sr-only">Target Outfit Budget</legend>
                  {BUDGET_TIERS.map((tier) => {
                    const checked = answers.budgetTierId === tier.id;
                    return (
                      <label
                        key={tier.id}
                        className={`flex cursor-pointer items-center justify-between rounded-[18px] px-5 py-4 transition-[background-color,color,box-shadow] duration-200 ${
                          checked
                            ? "bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[var(--shadow-soft)]"
                            : "bg-[var(--bg-secondary)]/80 text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                        }`}
                      >
                        <span className="tabular-nums text-sm font-medium">{tier.label}</span>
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

              {/* Step 5: Tactile Color Swatch Cards */}
              {step === 5 ? (
                <fieldset
                  aria-describedby={validationError ? "quiz-step-error" : undefined}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
                >
                  <legend className="sr-only">Preferred Colours</legend>
                  {PREFERRED_COLORS.map((color) => {
                    const checked = answers.preferredColors.includes(color.id);
                    return (
                      <label
                        key={color.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-[18px] px-4 py-4 transition-[background-color,color,box-shadow] duration-200 ${
                          checked
                            ? "bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[var(--shadow-soft)]"
                            : "bg-[var(--bg-secondary)]/80 text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                        }`}
                      >
                        <span className="flex items-center gap-3 text-sm font-medium">
                          <span
                            className="h-6 w-6 shrink-0 rounded-full ring-1 ring-[var(--border-strong)]"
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

          <div className="mt-10 flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
              className="w-full sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </Button>

            <Button variant="primary" size="lg" onClick={handleNext} className="w-full sm:w-auto">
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
