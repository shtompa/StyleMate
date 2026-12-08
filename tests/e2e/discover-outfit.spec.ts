import { expect, test } from "@playwright/test";

test("Journey 1: Discover and filter an outfit from Home to Outfit Details", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.getByRole("link", { name: /^explore$/i }).click();
  await expect(page).toHaveURL(/\/explore/);

  await page.getByRole("button", { name: /^men$/i }).click();
  await expect(page).toHaveURL(/category=men/);

  const firstOutfitHeadingLink = page.locator("article h3 a").first();
  await firstOutfitHeadingLink.click();
  await expect(page).toHaveURL(/\/outfits\//);
  await expect(page.getByRole("table", { name: /product breakdown/i })).toBeVisible();
});
