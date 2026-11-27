import { expect, test } from "@playwright/test";

test.describe("about section", () => {
  test("shows the PDF copy and the printer", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#about");
    await section.scrollIntoViewIfNeeded();
    await expect(
      section.getByRole("heading", { level: 2, name: /bring walls to life/ }),
    ).toBeVisible();
    await expect(
      section.getByRole("img", { name: /Print Era vertical UV wall printer/ }),
    ).toBeVisible();
  });

  test("service showcase: next, pick and pause", async ({ page }) => {
    await page.goto("/");
    const showcase = page.getByRole("region", { name: "What we print" });
    await showcase.scrollIntoViewIfNeeded();
    await showcase.getByRole("button", { name: "Pause autoplay" }).click();
    await expect(
      showcase.getByRole("heading", { level: 4, name: "Home & feature walls" }),
    ).toBeVisible();

    await showcase.getByRole("button", { name: "Next service" }).click();
    await expect(
      showcase.getByRole("heading", { level: 4, name: "Devotional artwork" }),
    ).toBeVisible();

    await showcase
      .getByRole("button", { name: "Show 3D-effect & acrylic" })
      .click();
    await expect(
      showcase.getByRole("heading", { level: 4, name: "3D-effect & acrylic" }),
    ).toBeVisible();
    await expect(
      showcase.getByRole("button", { name: "Show 3D-effect & acrylic" }),
    ).toHaveAttribute("aria-current", "true");
  });
});
