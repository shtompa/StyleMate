import type { QuizAnswers } from "@/features/style-quiz/stores/quiz-store";

export function validateQuizStep(step: number, answers: QuizAnswers): string | null {
  switch (step) {
    case 1:
      return answers.category ? null : "Please select a category to continue.";
    case 2:
      return answers.styles.length > 0 ? null : "Please choose at least one fashion style.";
    case 3:
      return answers.occasions.length > 0 ? null : "Please select at least one occasion.";
    case 4:
      return answers.budgetTierId ? null : "Please choose your target outfit budget.";
    case 5:
      return answers.preferredColors.length > 0
        ? null
        : "Please choose at least one colour preference or 'No preference'.";
    default:
      return null;
  }
}
