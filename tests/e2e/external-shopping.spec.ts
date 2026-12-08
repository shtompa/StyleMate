import { expect, test } from "@playwright/test";

test("Journey 5: Buy Now links open brand product pages in a new tab safely", async ({ page }) => {
  await page.goto("/outfits/linen-summer-tailoring");
  await expect(page.getByRole("heading", { name: /linen summer tailoring/i })).toBeVisible();

  const buyLink = page.getByRole("link", { name: /buy now/i }).first();
  await expect(buyLink).toHaveAttribute("target", "_blank");
  await expect(buyLink).toHaveAttribute("rel", /noopener/);

  const href = await buyLink.getAttribute("href");
  expect(href).toMatch(/^https:\/\//);
});
