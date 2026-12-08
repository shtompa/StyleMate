import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  "/",
  "/explore",
  "/outfits/linen-summer-tailoring",
  "/style-quiz",
  "/wishlist",
  "/login",
  "/signup",
];

for (const route of ROUTES) {
  test(`Accessibility audit passes with zero critical/serious violations on ${route}`, async ({
    page,
  }) => {
    await page.goto(route);
    await page.waitForLoadState("networkidle");

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    const blocking = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );
    expect(blocking).toEqual([]);
  });
}
