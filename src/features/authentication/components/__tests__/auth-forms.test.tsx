import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import type { ReactElement } from "react";
import { LoginForm } from "@/features/authentication/components/login-form";
import { SignupForm } from "@/features/authentication/components/signup-form";

const pushMock = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock, refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(""),
}));

function renderWithQuery(ui: ReactElement) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe("Auth Forms", () => {
  it("validates invalid email and missing password on LoginForm", async () => {
    renderWithQuery(<LoginForm />);
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    expect(await screen.findByText(/valid email/i)).toBeInTheDocument();
  });

  it("logs in demo user via MSW and redirects", async () => {
    renderWithQuery(<LoginForm />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "aarav@stylemate.in" } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "Password123!" } });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith("/profile");
    });
  });

  it("validates matching passwords on SignupForm", async () => {
    renderWithQuery(<SignupForm />);
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Riya Sharma" } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "riya@stylemate.in" } });
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "Password123!" } });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: "Different123!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    expect(await screen.findByText(/passwords do not match/i)).toBeInTheDocument();
  });
});
