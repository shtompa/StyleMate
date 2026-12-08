import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  getBudgetTierById,
  type FashionCategory,
  type FashionStyle,
  type Occasion,
  type PreferredColor,
} from "@/config/taxonomy";
import type { UserPreferences } from "@/types/domain";

export interface QuizAnswers {
  category?: FashionCategory;
  styles: FashionStyle[];
  occasions: Occasion[];
  budgetTierId?: string;
  preferredColors: PreferredColor[];
}

interface QuizStoreState {
  step: number;
  answers: QuizAnswers;
  setStep: (step: number) => void;
  setCategory: (category: FashionCategory) => void;
  toggleStyle: (style: FashionStyle) => void;
  toggleOccasion: (occasion: Occasion) => void;
  setBudgetTier: (tierId: string) => void;
  toggleColor: (color: PreferredColor) => void;
  resetQuiz: () => void;
  toUserPreferences: () => UserPreferences | null;
}

const INITIAL_ANSWERS: QuizAnswers = {
  category: undefined,
  styles: [],
  occasions: [],
  budgetTierId: undefined,
  preferredColors: [],
};

export const useQuizStore = create<QuizStoreState>()(
  persist(
    (set, get) => ({
      step: 1,
      answers: INITIAL_ANSWERS,
      setStep: (step) => set({ step: Math.max(1, Math.min(5, step)) }),
      setCategory: (category) => set((state) => ({ answers: { ...state.answers, category } })),
      toggleStyle: (style) =>
        set((state) => {
          const exists = state.answers.styles.includes(style);
          return {
            answers: {
              ...state.answers,
              styles: exists
                ? state.answers.styles.filter((item) => item !== style)
                : [...state.answers.styles, style],
            },
          };
        }),
      toggleOccasion: (occasion) =>
        set((state) => {
          const exists = state.answers.occasions.includes(occasion);
          return {
            answers: {
              ...state.answers,
              occasions: exists
                ? state.answers.occasions.filter((item) => item !== occasion)
                : [...state.answers.occasions, occasion],
            },
          };
        }),
      setBudgetTier: (budgetTierId) =>
        set((state) => ({ answers: { ...state.answers, budgetTierId } })),
      toggleColor: (color) =>
        set((state) => {
          if (color === "any") {
            return {
              answers: {
                ...state.answers,
                preferredColors: state.answers.preferredColors.includes("any") ? [] : ["any"],
              },
            };
          }
          const withoutAny = state.answers.preferredColors.filter((c) => c !== "any");
          const exists = withoutAny.includes(color);
          return {
            answers: {
              ...state.answers,
              preferredColors: exists
                ? withoutAny.filter((item) => item !== color)
                : [...withoutAny, color],
            },
          };
        }),
      resetQuiz: () => set({ step: 1, answers: INITIAL_ANSWERS }),
      toUserPreferences: () => {
        const { category, styles, occasions, budgetTierId, preferredColors } = get().answers;
        if (!category || styles.length === 0 || occasions.length === 0 || !budgetTierId) {
          return null;
        }
        const tier = getBudgetTierById(budgetTierId);
        if (!tier) return null;

        return {
          category,
          styles,
          occasions,
          budget: {
            min: tier.min,
            max: tier.max,
            tierId: tier.id,
          },
          preferredColors: preferredColors.length > 0 ? preferredColors : ["any"],
        };
      },
    }),
    {
      name: "stylemate-quiz",
      skipHydration: true,
    }
  )
);
