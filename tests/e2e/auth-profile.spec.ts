import { expect, test } from "@playwright/test";

test("Journey 4: Route protection, signup, profile access, and logout", async ({ page }) => {
  await page.goto("/profile");
  await expect(page).toHaveURL(/\/login\?redirect=%2Fprofile/);

  await page.getByRole("link", { name: /create an account/i }).click();
  await expect(page).toHaveURL(/\/signup/);

  await page.getByLabel(/full name/i).fill("Ananya Rao");
  await page.getByLabel(/email/i).fill("ananya@stylemate.in");
  await page.getByLabel(/^password$/i).fill("Password123!");
  await page.getByLabel(/confirm password/i).fill("Password123!");
  await page.getByRole("button", { name: /create account/i }).click();

  await expect(page).toHaveURL(/\/profile/);
  await expect(page.getByRole("heading", { name: /ananya rao/i })).toBeVisible();

  await page.getByRole("link", { name: /edit preferences/i }).click();
  await expect(page).toHaveURL(/\/profile\/preferences/);
  await page.getByRole("button", { name: /save preferences/i }).click();

  await page.getByRole("link", { name: /back to profile/i }).click();
  await page.getByRole("button", { name: /logout/i }).click();
  await expect(page).toHaveURL("/");
});
