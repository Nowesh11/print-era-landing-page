import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("home page smoke test", () => {
  test("loads with 200 and the correct title", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(
      "Print Era | UV Wall Printing Specialist in Penang, Malaysia",
    );
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("has no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });

  test("WhatsApp link uses the right number", async ({ page }) => {
    await page.goto("/");
    const link = page.getByTestId("nav-whatsapp");
    await expect(link).toBeAttached();
    const href = await link.getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/60173066563\?text=/);
    const text = new URL(href ?? "").searchParams.get("text");
    expect(text).toContain("Hi Print Era!");
  });

  test("has no serious or critical axe violations", async ({ page }) => {
    await page.goto("/");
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

  test("fits the viewport with no horizontal scroll", async ({ page }) => {
    await page.goto("/");
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeAttached();
  });
});

test.describe("SEO", () => {
  test("structured data, canonical and hreflang are present", async ({
    page,
  }) => {
    await page.goto("/");
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const graph = blocks
      .map((b) => JSON.parse(b) as { "@graph"?: { "@type": unknown }[] })
      .flatMap((b) => b["@graph"] ?? []);
    const types = graph.flatMap((n) => [n["@type"]].flat());
    expect(types).toEqual(
      expect.arrayContaining(["LocalBusiness", "WebSite", "VideoObject"]),
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(
      page.locator('link[rel="alternate"][hreflang="ms"]'),
    ).toHaveAttribute("href", /\/ms$/);
  });

  test("sitemap, robots and manifest respond", async ({ request }) => {
    for (const path of [
      "/sitemap.xml",
      "/robots.txt",
      "/manifest.webmanifest",
    ]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/ms");
    expect(sitemap).toContain("print-era-at-work");
  });
});

test.describe("showreel", () => {
  test("video has a poster, sources and a pause button", async ({ page }) => {
    await page.goto("/");
    const video = page.locator("#about video");
    await video.scrollIntoViewIfNeeded();
    await expect(video).toHaveAttribute("poster", /print-era-at-work-poster/);
    await expect(video.locator("source")).toHaveCount(2);
    await expect(
      page.locator("#about").getByRole("button", { name: /the video/ }),
    ).toBeVisible();
  });
});
