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

    await showcase.getByRole("button", { name: "Next type" }).click();
    await expect(
      showcase.getByRole("heading", { level: 4, name: "Devotional artwork" }),
    ).toBeVisible();

    await showcase
      .getByRole("button", { name: "Show 3D-effect", exact: true })
      .click();
    await expect(
      showcase.getByRole("heading", { level: 4, name: "3D-effect" }),
    ).toBeVisible();
    await expect(
      showcase.getByRole("button", { name: "Show 3D-effect", exact: true }),
    ).toHaveAttribute("aria-current", "true");
  });

  test("five kinds of wall, including the UV wall panel series", async ({
    page,
  }) => {
    await page.goto("/");
    const section = page.locator("#about");
    await expect(
      section.getByRole("heading", { name: "Five kinds of wall we print" }),
    ).toBeAttached();
    const showcase = page.getByRole("region", { name: "What we print" });
    await showcase.scrollIntoViewIfNeeded();
    await showcase.getByRole("button", { name: "Pause autoplay" }).click();
    await showcase
      .getByRole("button", { name: "Show UV wall panel series" })
      .click();
    await expect(
      showcase.getByRole("heading", { level: 4, name: "UV wall panel series" }),
    ).toBeVisible();
  });

  test("lists the printer features", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#about");
    for (const name of [
      "Seamless printing",
      "High resolution",
      "UV curing",
      "Waterproof & fade-resistant",
      "Laser alignment",
      "Indoor & outdoor use",
    ]) {
      await expect(
        section.getByText(name, { exact: true }).first(),
      ).toBeAttached();
    }
  });
});
