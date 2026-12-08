import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { QuizWizard } from "@/features/style-quiz/components/quiz-wizard";
import { useQuizStore } from "@/features/style-quiz/stores/quiz-store";

const pushMock = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

describe("QuizWizard", () => {
  beforeEach(() => {
    pushMock.mockReset();
    useQuizStore.getState().resetQuiz();
  });

  it("blocks advancing without selection, preserves answers across Back/Next, and navigates to /recommendations", () => {
    render(<QuizWizard />);

    // Step 1: Category
    fireEvent.click(screen.getByRole("button", { name: /next/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/select a category/i);

    fireEvent.click(screen.getByRole("radio", { name: /^men$/i }));
    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    // Step 2: Styles
    expect(screen.getByRole("heading", { name: /preferred fashion styles/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: /smart casual/i }));
    fireEvent.click(screen.getByRole("button", { name: /back/i }));

    // Step 1 retains "Men"
    expect(screen.getByRole("radio", { name: /^men$/i })).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: /next/i }));
    expect(screen.getByRole("checkbox", { name: /smart casual/i })).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    // Step 3: Occasions
    fireEvent.click(screen.getByRole("checkbox", { name: /date night/i }));
    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    // Step 4: Budget
    fireEvent.click(screen.getByRole("radio", { name: /₹3,000–₹5,000/i }));
    fireEvent.click(screen.getByRole("button", { name: /next/i }));

    // Step 5: Colors & Submit
    fireEvent.click(screen.getByRole("checkbox", { name: /beige/i }));
    fireEvent.click(screen.getByRole("button", { name: /see my recommendations/i }));

    expect(pushMock).toHaveBeenCalledWith("/recommendations");
  });
});
