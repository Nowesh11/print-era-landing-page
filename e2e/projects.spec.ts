import { expect, test } from "@playwright/test";

test.describe("projects picture rail", () => {
  test("shows the heading and all fourteen prints", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#projects");
    await section.scrollIntoViewIfNeeded();
    await expect(
      section.getByRole("heading", {
        level: 2,
        name: "The projects we have done",
      }),
    ).toBeVisible();
    await expect(section.locator("[data-frame]")).toHaveCount(14);
  });

  test("keyboard: open a print, flip it, close it", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#projects");
    await section.scrollIntoViewIfNeeded();
    const first = section.getByRole("button", {
      name: "Ganesha Panel",
      exact: true,
    });
    await first.focus();
    await page.keyboard.press("Enter");

    const dialog = page.getByRole("dialog", { name: "Ganesha Panel" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("On the client’s wall")).toBeVisible();
    const ask = dialog.getByRole("link", { name: /Ask about this design/ });
    expect(await ask.getAttribute("href")).toMatch(
      /^https:\/\/wa\.me\/60173066563\?text=.*Ganesha/,
    );

    await dialog.getByRole("button", { name: "Job card" }).click();
    await expect(
      dialog.getByRole("button", { name: "Job card" }),
    ).toHaveAttribute("aria-pressed", "true");

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(first).toBeFocused();
  });

  test("autoplay can be paused", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#projects");
    await section.scrollIntoViewIfNeeded();
    const pause = section.getByRole("button", { name: "Pause autoplay" });
    await pause.click();
    await expect(
      section.getByRole("button", { name: "Play autoplay" }),
    ).toBeVisible();
  });
});
