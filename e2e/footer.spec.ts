import { expect, test } from "@playwright/test";

test.describe("torn poster footer", () => {
  test("shows brand, links and WhatsApp details", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await footer.scrollIntoViewIfNeeded();
    await expect(
      footer.getByRole("link", { name: /Print Era/ }).first(),
    ).toBeAttached();
    await expect(
      footer.getByRole("navigation", { name: "explore" }),
    ).toBeVisible();
    await expect(
      footer.getByRole("button", { name: /Copy our WhatsApp number/ }),
    ).toBeVisible();
    const talk = footer.getByRole("link", { name: "talk." });
    expect(await talk.getAttribute("href")).toMatch(
      /^https:\/\/wa\.me\/60173066563/,
    );
    await expect(
      footer.getByRole("link", { name: "Instagram" }),
    ).toHaveAttribute("href", "https://www.instagram.com/print.era.my/");
  });

  test("quick message opens WhatsApp with the text", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await footer.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200); // assembly
    await footer
      .getByLabel(/Tell us about your wall/)
      .fill("4 m mural in Ipoh");
    const [popup] = await Promise.all([
      context.waitForEvent("page"),
      footer.getByRole("button", { name: /Send on WhatsApp/ }).click(),
    ]);
    expect(new URL(popup.url()).searchParams.get("text")).toContain(
      "4 m mural in Ipoh",
    );
    await popup.close();
  });

  test("the pin can be pulled", async ({ page }) => {
    await page.goto("/");
    const pin = page.getByRole("button", {
      name: "Pull the pin to tear a new edge",
    });
    await pin.scrollIntoViewIfNeeded();
    await page.waitForTimeout(2800); // drop + rip
    await pin.click();
    await expect(pin).toHaveAttribute("data-pin", "lift");
  });
});
