import { expect, test } from "@playwright/test";

test("Journey 2: Complete 5-step Style Quiz and view recommendations", async ({ page }) => {
  await page.goto("/style-quiz");
  await expect(page.getByRole("heading", { name: /select your category/i })).toBeVisible();

  await page.getByRole("radio", { name: "Men", exact: true }).check();
  await page.getByRole("button", { name: "Next", exact: true }).click();

  await page.getByLabel("Smart Casual").check();
  await page.getByRole("button", { name: "Next", exact: true }).click();

  await page.getByLabel("Date Night").check();
  await page.getByRole("button", { name: "Next", exact: true }).click();

  await page.getByLabel("Above ₹10,000").check();
  await page.getByRole("button", { name: "Next", exact: true }).click();

  await page.getByLabel("Beige").check();
  await page.getByRole("button", { name: /see my recommendations/i }).click();

  await expect(page).toHaveURL(/\/recommendations/);
  await expect(page.getByRole("heading", { name: /your style recommendations/i })).toBeVisible();
  await expect(page.locator("article").first()).toBeVisible();

  await page.locator("article h3 a").first().click();
  await expect(page).toHaveURL(/\/outfits\//);
});
