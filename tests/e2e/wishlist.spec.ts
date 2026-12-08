import { expect, test } from "@playwright/test";

test("Journey 3: Save an outfit to Wishlist and remove it", async ({ page }) => {
  await page.goto("/outfits/linen-summer-tailoring");
  await expect(page.getByRole("heading", { name: /linen summer tailoring/i })).toBeVisible();

  await page.getByRole("button", { name: /save to wishlist/i }).click();
  await expect(page.getByRole("button", { name: /saved to wishlist/i })).toBeVisible();

  await page.goto("/wishlist");
  await expect(page.getByRole("heading", { name: /your curated wishlist/i })).toBeVisible();
  await expect(page.getByText(/linen summer tailoring/i)).toBeVisible();

  await page.getByRole("button", { name: /remove linen summer tailoring/i }).click();
  await expect(page.getByText(/your wishlist is empty/i)).toBeVisible();
});
