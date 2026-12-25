import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PAGES, blockExternal, loadLazyImages } from "./helpers";

for (const path of PAGES) {
  test.describe(path, () => {
    test("laadt zonder fouten en past op het scherm", async ({ page, baseURL }) => {
      await blockExternal(page);
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(`js: ${e.message}`));
      page.on("response", (r) => {
        if (r.url().startsWith(baseURL!) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
      });
      const res = await page.goto(path);
      expect(res!.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await loadLazyImages(page);
      const broken = await page.evaluate(() =>
        [...document.images].filter((i) => i.getAttribute("src") && i.src.startsWith(location.origin) && !i.naturalWidth).map((i) => i.src));
      expect(broken, "kapotte afbeeldingen").toEqual([]);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, "horizontale overloop in px").toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });

    test("voldoet aan WCAG 2.1 A/AA (axe)", async ({ page }) => {
      await blockExternal(page);
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.length}x ${v.nodes.slice(0, 4).map((n) => n.target + " " + (n.any[0]?.message ?? "")).join(" | ")}`)).toEqual([]);
    });
  });
}

test("onbekende pagina geeft de eigen 404-pagina", async ({ page }) => {
  await blockExternal(page);
  const res = await page.goto("/bestaat-niet");
  expect(res!.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Pagina niet gevonden" })).toBeVisible();
});
