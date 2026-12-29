import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";

vi.mock("next/navigation", () => ({
  usePathname: () => "/explore",
  useRouter: () => ({ push: vi.fn() }),
}));

describe("Navigation chrome", () => {
  it("renders primary desktop navigation links with accessible landmarks", async () => {
    const { container } = render(<Header wishlistCount={2} isAuthenticated={false} />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /stylemate/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /explore/i })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: /find your style/i })).toHaveAttribute(
      "href",
      "/style-quiz"
    );
    expect(screen.getByRole("link", { name: /wishlist/i })).toHaveTextContent("2");
    expect(screen.getByRole("link", { name: /login/i })).toHaveAttribute("href", "/login");

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("renders mobile bottom navigation with 5 concise destinations", () => {
    render(<MobileNav />);
    const nav = screen.getByRole("navigation", { name: /mobile/i });
    expect(nav.querySelectorAll("a")).toHaveLength(5);
  });
});
