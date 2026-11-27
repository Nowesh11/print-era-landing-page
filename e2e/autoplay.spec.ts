import { expect, test } from "@playwright/test";

test.describe("autoplay", () => {
  test("highlights cycle on their own and can be paused", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("section[aria-labelledby=highlights-title]");
    await section.scrollIntoViewIfNeeded();
    await page.mouse.move(1, 1);
    await expect(
      section.getByRole("button", { name: "Fast and Simple" }),
    ).toHaveAttribute("aria-pressed", "true", { timeout: 8000 });
    await section.getByRole("button", { name: "Pause the highlights" }).click();
    await expect(
      section.getByRole("button", { name: "Play the highlights" }),
    ).toBeVisible();
  });

  test("contact photos slide on their own and show whole", async ({ page }) => {
    await page.goto("/");
    const slides = page.locator("#contact [aria-roledescription=carousel]");
    await slides.scrollIntoViewIfNeeded();
    await page.mouse.move(1, 1);
    await expect(
      slides.getByRole("button", { name: /Show photo 2/ }),
    ).toHaveAttribute("aria-current", "true", { timeout: 8000 });
    // frame and photo share the same 4:5 shape, so nothing is cropped
    const img = slides.getByRole("img").first();
    const ratio = await img.evaluate(
      (i: HTMLImageElement) =>
        i.naturalWidth /
        i.naturalHeight /
        (i.getBoundingClientRect().width / i.getBoundingClientRect().height),
    );
    expect(Math.abs(ratio - 1)).toBeLessThan(0.05);
  });
});
