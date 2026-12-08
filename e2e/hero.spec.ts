import { expect, test } from "@playwright/test";

test.describe("hero + nav", () => {
  test("shows the headline, CTAs and logo", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "A New Way to Experience Your Walls",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Create my wall/ }),
    ).toHaveAttribute("href", "#contact");
    await expect(
      page.getByRole("link", { name: /Explore designs/ }),
    ).toHaveAttribute("href", "#projects");
    await expect(
      page
        .getByRole("navigation", { name: "Main" })
        .getByRole("img", { name: /^Print Era/ }),
    ).toBeVisible();
  });

  test("carousel: next button changes project, pause stops autoplay", async ({
    page,
  }) => {
    await page.goto("/");
    const carousel = page.getByRole("region", {
      name: "Walls we have printed",
    });
    await carousel.scrollIntoViewIfNeeded();
    const pause = carousel.getByRole("button", { name: "Pause autoplay" });
    await pause.click();
    await expect(
      carousel.getByRole("button", { name: "Play autoplay" }),
    ).toBeVisible();

    const pager = carousel.getByRole("button", {
      name: "Show The Arches of Madinah",
    });
    await expect(pager).toHaveAttribute("aria-current", "true");
    await carousel.getByRole("button", { name: "Next project" }).click();
    await expect(
      carousel.getByRole("button", { name: "Show Nanas Thai 3D Illusion" }),
    ).toHaveAttribute("aria-current", "true");

    // Paused: stays on the same project past the autoplay interval.
    await page.waitForTimeout(11_000);
    await expect(
      carousel.getByRole("button", { name: "Show Nanas Thai 3D Illusion" }),
    ).toHaveAttribute("aria-current", "true");
  });

  test("carousel autoplays to the next project", async ({ page }) => {
    await page.goto("/");
    const carousel = page.getByRole("region", {
      name: "Walls we have printed",
    });
    await carousel.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    await expect(
      carousel.getByRole("button", { name: "Show Nanas Thai 3D Illusion" }),
    ).toHaveAttribute("aria-current", "true", { timeout: 15_000 });
  });

  test("enquiry link goes to WhatsApp with the project name", async ({
    page,
  }) => {
    await page.goto("/");
    const href = await page
      .getByRole("link", { name: /Ask about a wall like this/ })
      .getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/60173066563\?text=/);
    expect(new URL(href ?? "").searchParams.get("text")).toContain(
      "The Arches of Madinah",
    );
  });

  test("mobile menu opens and lists the sections", async ({ page }) => {
    const width = page.viewportSize()?.width ?? 0;
    test.skip(width >= 1280, "menu button is mobile/tablet only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Projects" })).toBeVisible();
  });

  test("square project frame shows the location", async ({ page }) => {
    await page.goto("/");
    const carousel = page.getByRole("region", {
      name: "Walls we have printed",
    });
    await expect(
      carousel.getByText("Serene Heights, Semenyih, Selangor").first(),
    ).toBeVisible();
    await expect(
      page.getByText("UV wall printing specialist", { exact: false }).first(),
    ).toBeVisible();
  });
});
