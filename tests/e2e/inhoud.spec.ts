import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { PAGES, blockExternal } from "./helpers";

const BESLOTEN = ["/leden", "/bestuur"];
const OPENBAAR = PAGES.filter((p) => !BESLOTEN.includes(p));
const SITE = "https://baarnsmannenkoor.nl";
const adres = (p: string) => SITE + (p === "/" ? "/" : `${p}/`);

// Content does not depend on screen size.
test.beforeEach(({}, info) => test.skip(info.project.name !== "desktop", "inhoud is op elk scherm gelijk"));

test("sitemap noemt precies de openbare pagina's", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const locs = [...(await res.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  expect(locs.sort()).toEqual(OPENBAAR.map(adres).sort());
});

test("robots.txt verwijst naar de sitemap", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${SITE}/sitemap.xml`);
});

for (const path of OPENBAAR) {
  test(`${path}: vast adres, titel en omschrijving voor zoekmachines`, async ({ page }) => {
    await blockExternal(page);
    await page.goto(path);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", adres(path));
    await expect(page.locator("meta[property='og:url']")).toHaveAttribute("content", adres(path));
    await expect(page.locator("meta[name=robots]")).toHaveCount(0);
    const omschrijving = await page.locator("meta[name=description]").getAttribute("content");
    expect(omschrijving!.length).toBeGreaterThan(50);
    expect(await page.content()).not.toMatch(/kooor/i);
  });
}

for (const path of [...BESLOTEN, "/bestaat-niet"]) {
  test(`${path}: niet in zoekresultaten`, async ({ page }) => {
    await blockExternal(page);
    await page.goto(path);
    await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", "noindex");
  });
}

test("kaartknop op Contact is zichtbaar tegen de achtergrond", async ({ page }) => {
  await blockExternal(page);
  await page.goto("/contact");
  const knop = page.getByRole("link", { name: /Bekijk in Google Maps/ });
  const kleur = await knop.evaluate((e) => getComputedStyle(e).backgroundColor);
  const vlak = await page.locator(".map-placeholder").evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(kleur).not.toBe("rgba(0, 0, 0, 0)");
  expect(kleur).not.toBe(vlak);
});

test("homepage toont alleen kaartverkoop voor een concert dat nog komt", async ({ page }) => {
  await blockExternal(page);
  const concerten: { titel: string; tot: string; prijzen?: string }[] =
    JSON.parse(readFileSync("src/data/concerten.json", "utf8"));
  const inVerkoop = concerten.find((c) => c.prijzen && Date.parse(c.tot) > Date.now());
  await page.goto("/");
  const banner = page.locator("#concert-banner");
  if (inVerkoop) await expect(banner).toContainText(inVerkoop.titel);
  else await expect(banner).toHaveCount(0);
});

test("teksten zijn bijgewerkt na het kerstconcert van 2026", async ({ page }) => {
  await blockExternal(page);
  await page.goto("/events");
  const eerder = page.locator(".past-item", { hasText: "Alle kleuren van Kerst" });
  await expect(eerder).toBeVisible();
  await expect(eerder).toContainText("December 2026");
  await page.goto("/leden");
  expect(await page.content()).not.toContain("komende Kerstconcert 2026");
});

test("spreekt de bezoeker overal met je aan", async ({ page }) => {
  await blockExternal(page);
  for (const path of PAGES) {
    await page.goto(path);
    const tekst = await page.evaluate(() =>
      document.body.innerText +
      [...document.querySelectorAll("[placeholder]")].map((e) => " " + e.getAttribute("placeholder")).join(""));
    expect(tekst.match(/(^|\s)(u|uw)(?=[\s@.,?!]|$)/gi) ?? [], path).toEqual([]);
  }
});
