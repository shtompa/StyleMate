import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { QuizWizard } from "@/features/style-quiz/components/quiz-wizard";

export const metadata: Metadata = buildPageMetadata({
  title: "Find Your Style",
  description: "Answer 5 quick styling questions to discover outfits matched to your taste.",
  path: "/style-quiz",
});

export default function StyleQuizPage() {
  return <QuizWizard />;
}
