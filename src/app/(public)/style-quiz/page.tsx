import type { Metadata } from "next";
import { QuizWizard } from "@/features/style-quiz/components/quiz-wizard";

export const metadata: Metadata = {
  title: "Find Your Style",
  description: "Answer 5 quick styling questions to discover outfits matched to your taste.",
};

export default function StyleQuizPage() {
  return <QuizWizard />;
}
