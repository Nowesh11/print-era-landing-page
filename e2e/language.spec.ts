import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Bahasa Melayu", () => {
  test("/ms loads in Malay with its own lang and title", async ({ page }) => {
    const response = await page.goto("/ms");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "ms");
    await expect(page).toHaveTitle(
      "Print Era | Pakar Cetakan Dinding UV di Pulau Pinang, Malaysia",
    );
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Cara Baharu Menikmati Dinding Anda",
      }),
    ).toBeVisible();
  });

  test("the switch links both languages", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "English" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await nav.getByRole("link", { name: "Bahasa Melayu" }).click();
    await expect(page).toHaveURL(/\/ms$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ms");
    await page
      .getByRole("navigation", { name: "Utama" })
      .getByRole("link", { name: "English" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("WhatsApp messages are in Malay", async ({ page }) => {
    await page.goto("/ms");
    const href = await page.getByTestId("nav-whatsapp").getAttribute("href");
    const text = new URL(href ?? "").searchParams.get("text");
    expect(text).toContain("Hai Print Era!");
  });

  test("has no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto("/ms");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });

  test("has no serious or critical axe violations", async ({ page }) => {
    await page.goto("/ms");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const blocking = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(
      blocking.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`),
    ).toEqual([]);
  });

  test("unknown pages return 404", async ({ page }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
  });
});
