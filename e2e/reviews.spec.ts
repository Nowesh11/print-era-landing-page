import { expect, test } from "@playwright/test";

test.describe("reviews", () => {
  test("shows the real reviews and the Google rating", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#reviews");
    await section.scrollIntoViewIfNeeded();
    await expect(
      section.getByRole("heading", { level: 2, name: /What our clients say/ }),
    ).toBeVisible();
    // Accessible list: one entry per real review
    await expect(section.locator("ul.sr-only > li")).toHaveCount(6);
    await expect(section.locator("ul.sr-only")).toContainText("Mr. Vinoth");
    await expect(section.getByText("10 Google reviews")).toBeVisible();
    await expect(
      section.getByRole("link", { name: /See all reviews on Google/ }),
    ).toHaveAttribute("href", /maps\.google\.com/);
    await expect(section.getByText("5 star average client rating")).toHaveCount(
      2,
    );
    await expect(section.getByText("7 m", { exact: true })).toBeVisible();
  });

  test("scrolling wall can be paused", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#reviews");
    await section.scrollIntoViewIfNeeded();
    await section
      .getByRole("button", { name: "Pause the scrolling reviews" })
      .click();
    await expect(
      section.getByRole("button", { name: "Play the scrolling reviews" }),
    ).toBeVisible();
  });
});
