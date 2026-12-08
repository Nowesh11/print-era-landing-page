import { expect, test } from "@playwright/test";

test.describe("how it works glass folders", () => {
  test("three steps, each with a folder", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#how-it-works");
    await section.scrollIntoViewIfNeeded();
    await expect(
      section.getByRole("heading", {
        level: 2,
        name: /Your idea to your wall/,
      }),
    ).toBeVisible();
    await expect(
      section
        .getByRole("listitem")
        .filter({ has: page.getByRole("heading", { level: 3 }) }),
    ).toHaveCount(3);
    await expect(
      section.getByRole("button", { name: /^Open Consultation/ }),
    ).toBeAttached();
  });

  test("open a folder, view a photo, close with Escape", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#how-it-works");
    const folder = section.getByRole("button", {
      name: /^Open Setup & printing/,
    });
    await folder.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200); // entrance
    await folder.click();
    const close = section.getByRole("button", {
      name: /^Close Setup & printing/,
    });
    await expect(close).toHaveAttribute("aria-expanded", "true");

    await section
      .getByRole("list", { name: "Setup & printing contents" })
      .getByRole("button", { name: "Printing on the wall" })
      .click();
    const dialog = page.getByRole("dialog", { name: "Printing on the wall" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("img")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(close).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(
      section.getByRole("button", { name: /^Open Setup & printing/ }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  test("checklist note links to the contact section", async ({ page }) => {
    await page.goto("/");
    const link = page
      .locator("#how-it-works")
      .getByRole("link", { name: /What to send us/ });
    await expect(link).toHaveAttribute("href", "#contact");
  });

  test("every item is listed under its folder and opens directly", async ({
    page,
  }) => {
    await page.goto("/");
    const section = page.locator("#how-it-works");
    const list = section
      .getByRole("listitem")
      .filter({ hasText: "Mockup approval & booking" })
      .getByRole("list")
      .last();
    await list.scrollIntoViewIfNeeded();
    await expect(list.getByRole("button")).toHaveCount(3);
    await list.getByRole("button", { name: /Designing your mockup/ }).click();
    const dialog = page.getByRole("dialog", { name: "Designing your mockup" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
  });
});
