import { expect, test } from "@playwright/test";

test.describe("faq chat", () => {
  test("first answer open, others closed and hidden", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#faq");
    await section.scrollIntoViewIfNeeded();
    const first = section.getByRole("button", {
      name: "Is this wallpaper or a sticker?",
    });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await expect(
      section.getByText(/There is no wallpaper sheet/),
    ).toBeVisible();
    // Closed answers are not in the page at all
    await expect(section.getByText(/personalised quotation/)).toHaveCount(0);
  });

  test("opening a question shows its answer and closes the last", async ({
    page,
  }) => {
    await page.goto("/");
    const section = page.locator("#faq");
    await section.scrollIntoViewIfNeeded();
    const price = section.getByRole("button", {
      name: "How do I get a price?",
    });
    await price.click();
    await expect(price).toHaveAttribute("aria-expanded", "true");
    await expect(section.getByText(/personalised quotation/)).toBeVisible();
    await expect(
      section.getByRole("button", { name: "Is this wallpaper or a sticker?" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  test("has FAQPage structured data for all questions", async ({ page }) => {
    await page.goto("/");
    const json = await page
      .locator('#faq script[type="application/ld+json"]')
      .textContent();
    const data = JSON.parse(json ?? "{}");
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(8);
  });
});
