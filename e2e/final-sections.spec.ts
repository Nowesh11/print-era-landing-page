import { expect, test } from "@playwright/test";

test.describe("highlights, materials, contact, floating button", () => {
  test("highlights: choosing a title shows its text", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("section[aria-labelledby=highlights-title]");
    await section.scrollIntoViewIfNeeded();
    const fast = section.getByRole("button", { name: "Fast and Simple" });
    await fast.click();
    await expect(fast).toHaveAttribute("aria-pressed", "true");
    await expect(section.getByText(/no drilling and no dust/)).toBeVisible();
  });

  test("materials: picking a surface selects it", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#materials");
    await section.scrollIntoViewIfNeeded();
    await section.getByRole("button", { name: "Pause the surfaces" }).click();
    const glass = section.getByRole("button", { name: "Glass", exact: true });
    await glass.click();
    await expect(glass).toHaveAttribute("aria-pressed", "true");
    await expect(
      section.getByRole("img", { name: /Glass: illustration/ }),
    ).toBeVisible();
  });

  test("contact: validates, then opens WhatsApp with the enquiry", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    const section = page.locator("#contact");
    await section.scrollIntoViewIfNeeded();
    const submit = section.getByRole("button", {
      name: /Continue on WhatsApp/,
    });
    await submit.click();
    await expect(section.getByText("Tell us your name")).toBeVisible();
    await expect(section.getByLabel("Your name")).toHaveAttribute(
      "aria-invalid",
      "true",
    );

    await section.getByLabel("Your name").fill("Aisha");
    await section.getByLabel("Project location").fill("Ipoh");
    await section.getByLabel("Wall width").fill("10");
    await section.getByLabel("Wall height").fill("8");
    await section.getByRole("combobox", { name: /What's your space/ }).click();
    await page.getByRole("option", { name: "Prayer space" }).click();
    const [popup] = await Promise.all([
      context.waitForEvent("page"),
      submit.click(),
    ]);
    const text = new URL(popup.url()).searchParams.get("text") ?? "";
    expect(text).toContain("Name: Aisha");
    expect(text).toContain("Wall size: 10 W × 8 H (Feet)");
    expect(text).toContain("Space: Prayer space");
    await popup.close();
    await expect(section.getByText("Your enquiry is ready")).toBeVisible();
  });

  test("floating WhatsApp button appears after the hero", async ({ page }) => {
    await page.goto("/");
    const fab = page.getByTestId("whatsapp-fab");
    await expect(fab).toHaveAttribute("aria-hidden", "true");
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await expect(fab).not.toHaveAttribute("aria-hidden", "true");
    expect(await fab.getAttribute("href")).toMatch(
      /^https:\/\/wa\.me\/60173066563/,
    );
  });

  test("every nav link has a section to go to", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page
      .getByRole("navigation", { name: "Main" })
      .locator('a[href^="#"]')
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    for (const h of new Set(hrefs)) {
      await expect(page.locator(h!)).toHaveCount(1);
    }
  });
});
