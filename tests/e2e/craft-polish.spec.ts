import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/explore",
  "/outfits/linen-summer-tailoring",
  "/style-quiz",
  "/wishlist",
  "/login",
  "/signup",
];

const VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];

test.describe("Editorial craft & polish invariants", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`Metadata and preview image are present and reachable on ${route}`, async ({
      page,
      request,
    }) => {
      await page.goto(route);
      await page.waitForLoadState("networkidle");

      const title = await page.title();
      expect(title.trim().length).toBeGreaterThan(5);

      const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
      const twitterImage = await page.locator('meta[name="twitter:image"]').getAttribute("content");

      expect(ogImage).toBeTruthy();
      expect(twitterImage).toBeTruthy();

      const ogResponse = await request.get(ogImage!);
      expect(ogResponse.status()).toBe(200);

      if (route === "/outfits/linen-summer-tailoring") {
        expect(title).toContain("Linen Summer Tailoring");
        expect(ogImage).toContain("linen-summer-tailoring.jpg");
      }
    });
  }

  for (const vp of VIEWPORTS) {
    test(`No horizontal page overflow at ${vp.width}x${vp.height}`, async ({ page }) => {
      await page.setViewportSize(vp);
      for (const route of PUBLIC_ROUTES) {
        await page.goto(route);
        await page.waitForLoadState("networkidle");
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow on ${route} at ${vp.width}x${vp.height}`
        ).toBeLessThanOrEqual(overflow.innerWidth);
      }
    });
  }

  test("Primary buttons do not wrap onto two lines at desktop and mobile", async ({ page }) => {
    for (const vp of [
      { width: 375, height: 812 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(vp);
      for (const route of ["/", "/explore", "/style-quiz", "/login", "/wishlist"]) {
        await page.goto(route);
        await page.waitForLoadState("networkidle");

        const wrapped = await page.evaluate(() => {
          const candidates = Array.from(document.querySelectorAll("button, a.rounded-full"));
          const issues: string[] = [];

          for (const el of candidates) {
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            const style = window.getComputedStyle(el);
            if (style.display === "none" || style.visibility === "hidden") continue;
            // Skip mobile bottom nav icon+label stacked links and multi-row selector cards
            if (el.closest('nav[aria-label="Mobile navigation"]')) continue;
            if (el.querySelector("p, div")) continue;

            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            let node: Node | null;
            while ((node = walker.nextNode())) {
              const text = node.textContent?.trim();
              if (!text) continue;
              const parentEl = node.parentElement;
              if (!parentEl) continue;
              const parentStyle = window.getComputedStyle(parentEl);
              if (parentStyle.position === "absolute" && parentEl.className.includes("sr-only")) {
                continue;
              }
              const range = document.createRange();
              range.selectNodeContents(node);
              const rects = Array.from(range.getClientRects()).filter(
                (r) => r.width > 1 && r.height > 1
              );
              if (rects.length > 1) {
                issues.push(`${text} (${rects.length} lines)`);
              }
            }
          }
          return issues;
        });

        expect(wrapped, `Wrapped buttons on ${route} at ${vp.width}px`).toEqual([]);
      }
    }
  });

  test("Tab focus outline remains visible on interactive controls", async ({ page }) => {
    await page.goto("/login");
    await page.waitForLoadState("networkidle");

    const email = page.locator("#login-email");
    await email.focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");

    const outline = await email.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) };
    });
    expect(outline.style).not.toBe("none");
    expect(outline.width).toBeGreaterThanOrEqual(1);
  });

  test("Small text (<= 12px) never uses thin font weights (< 500)", async ({ page }) => {
    for (const route of ["/", "/explore", "/outfits/linen-summer-tailoring"]) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");

      const thinSmallText = await page.evaluate(() => {
        const issues: string[] = [];
        const all = Array.from(document.querySelectorAll("body *"));
        for (const el of all) {
          const hasDirectText = Array.from(el.childNodes).some(
            (n) => n.nodeType === Node.TEXT_NODE && (n.textContent?.trim().length ?? 0) > 0
          );
          if (!hasDirectText) continue;
          const style = window.getComputedStyle(el);
          if (style.display === "none" || style.visibility === "hidden") continue;
          if (
            el.className &&
            typeof el.className === "string" &&
            el.className.includes("sr-only")
          ) {
            continue;
          }
          const size = parseFloat(style.fontSize);
          const weight = parseFloat(style.fontWeight);
          if (size <= 12 && weight < 500) {
            issues.push(
              `${el.tagName}:${el.textContent?.trim().slice(0, 24)} (${size}px/${weight})`
            );
          }
        }
        return issues;
      });

      expect(thinSmallText, `Thin small text found on ${route}`).toEqual([]);
    }
  });

  test("Code elements render slashed zeros and mobile inputs are >= 16px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/login");
    await page.waitForLoadState("networkidle");

    const codeStyle = await page
      .locator("code")
      .first()
      .evaluate((el) => {
        const style = window.getComputedStyle(el);
        return style.fontVariantNumeric;
      });
    expect(codeStyle).toContain("slashed-zero");

    const inputFontSizes = await page.locator("input").evaluateAll((inputs) =>
      inputs
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        })
        .map((el) => parseFloat(window.getComputedStyle(el).fontSize))
    );
    expect(inputFontSizes.length).toBeGreaterThan(0);
    for (const size of inputFontSizes) {
      expect(size).toBeGreaterThanOrEqual(16);
    }
  });
});
