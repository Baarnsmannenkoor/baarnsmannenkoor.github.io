import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { blockExternal } from "./helpers";

const concerten: { titel: string; tot: string }[] =
  JSON.parse(readFileSync("src/data/concerten.json", "utf8"));

test.beforeEach(({ page }) => blockExternal(page));

test.describe("menu", () => {
  test("opent, sluit en navigeert op de telefoon", async ({ page }, info) => {
    test.skip(info.project.name !== "telefoon", "hamburgermenu bestaat alleen op kleine schermen");
    await page.goto("/");
    const toggle = page.locator("#nav-toggle");
    const link = page.locator("#main-nav").getByRole("link", { name: "Concerten" });
    await expect(link).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(link).toBeVisible();
    await toggle.click();
    await expect(link).toBeHidden();
    await toggle.click();
    await link.click();
    await expect(page).toHaveURL(/\/events\/?$/);
  });
});

test.describe("agenda", () => {
  const komend = concerten.filter((c) => Date.parse(c.tot) > Date.now());
  for (const path of ["/", "/events"]) {
    test(`${path}: toont komende concerten en geen verlopen`, async ({ page }) => {
      await page.goto(path);
      const agenda = page.locator("[data-agenda]");
      for (const c of komend) await expect(agenda.getByRole("heading", { name: c.titel })).toBeVisible();
      for (const c of concerten.filter((c) => !komend.includes(c)))
        await expect(agenda.getByRole("heading", { name: c.titel })).toBeHidden();
    });
    test(`${path}: is na het laatste concert netjes leeg`, async ({ page }) => {
      const laatste = Math.max(...concerten.map((c) => Date.parse(c.tot)));
      await page.clock.setFixedTime(new Date(laatste + 60_000));
      await page.goto(path);
      await expect(page.getByText("Nieuwe concertdata volgen binnenkort.")).toBeVisible();
      for (const c of concerten)
        await expect(page.locator("[data-agenda]").getByRole("heading", { name: c.titel })).toBeHidden();
    });
  }
});

test.describe("contactformulier", () => {
  test("verstuurt niets als verplichte velden leeg zijn", async ({ page }) => {
    let posts = 0;
    await page.route("https://formsubmit.co/**", (r) => { posts++; return r.abort(); });
    await page.goto("/contact");
    await page.getByRole("button", { name: "Verstuur bericht" }).click();
    expect(await page.locator("#name").evaluate((e: HTMLInputElement) => e.validity.valueMissing)).toBe(true);
    expect(posts).toBe(0);
  });
  test("verstuurt de juiste gegevens (onderschept, geen echte mail)", async ({ page }) => {
    let body = "";
    await page.route("https://formsubmit.co/**", (r) => {
      body = r.request().postData() ?? "";
      return r.fulfill({ status: 200, contentType: "text/html", body: "ok" });
    });
    await page.goto("/contact");
    await page.locator("#name").fill("Test Zanger");
    await page.locator("#email").fill("test@example.org");
    await page.locator("#subject").selectOption("lid-worden");
    await page.locator("#message").fill("Ik wil graag meezingen.");
    await page.getByRole("button", { name: "Verstuur bericht" }).click();
    await expect.poll(() => new URLSearchParams(body).get("name")).toBe("Test Zanger");
    const sent = new URLSearchParams(body);
    expect(sent.get("email")).toBe("test@example.org");
    expect(sent.get("subject")).toBe("lid-worden");
    expect(sent.get("message")).toBe("Ik wil graag meezingen.");
  });
  test("bedankt de bezoeker na verzenden", async ({ page }) => {
    await page.goto("/contact?bedankt=1");
    await expect(page.locator("#form-thanks")).toBeVisible();
    await expect(page.locator(".contact-form")).toBeHidden();
    await expect(page.getByText("Vul het formulier in")).toBeHidden();
  });
});

/** Swap the real hash for that of a test password: the real one is never needed here. */
async function metTestwachtwoord(page: Page, path: string) {
  const hash = createHash("sha256").update("test-wachtwoord").digest("hex");
  await page.route(`**${path}`, async (r) => {
    const res = await r.fetch();
    const html = (await res.text()).replace(/(PASSWORD_HASH = ")[0-9a-f]{64}/, `$1${hash}`);
    await r.fulfill({ response: res, body: html });
  });
}

for (const [path, content] of [["/leden", "#leden-content"], ["/bestuur", "#bestuur-content"]] as const) {
  test.describe(`inlog ${path}`, () => {
    test("fout wachtwoord blijft buiten, goed wachtwoord komt binnen", async ({ page }) => {
      await metTestwachtwoord(page, path);
      await page.goto(path);
      await expect(page.locator(content)).toBeHidden();
      await page.locator("#pw-input").fill("fout");
      await page.getByRole("button", { name: "Inloggen" }).click();
      await expect(page.locator("#gate-error")).toHaveText(/Onjuist wachtwoord/);
      await expect(page.locator(content)).toBeHidden();
      await page.locator("#pw-input").fill("test-wachtwoord");
      await page.getByRole("button", { name: "Inloggen" }).click();
      await expect(page.locator(content)).toBeVisible();
      await page.reload();
      await expect(page.locator(content)).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, "horizontale overloop in px na inloggen").toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 6).map((n) => n.target).join(" | ")}`)).toEqual([]);
    });
  });
}

test.describe("media", () => {
  test("fotogalerij: openen, bladeren, sluiten met Escape", async ({ page }) => {
    await page.goto("/media");
    const box = page.locator("#lightbox");
    await page.locator(".gallery-btn").first().click();
    await expect(box).toBeVisible();
    const src = await page.locator("#lightbox-img").getAttribute("src");
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#lightbox-img")).not.toHaveAttribute("src", src!);
    await page.keyboard.press("Escape");
    await expect(box).toBeHidden();
  });
  test("video laadt pas na een klik", async ({ page }) => {
    await page.goto("/media");
    await expect(page.locator("iframe[src*=youtube]")).toHaveCount(0);
    await page.locator(".yt-facade").first().click();
    await expect(page.locator("iframe[src*=youtube]")).toHaveCount(1);
  });
});

test("ledenpagina: stuk openen en downloaden", async ({ page }) => {
  await metTestwachtwoord(page, "/leden");
  await page.goto("/leden");
  await page.locator("#pw-input").fill("test-wachtwoord");
  await page.getByRole("button", { name: "Inloggen" }).click();
  const stuk = page.locator(".music-item").first();
  await expect(stuk.locator("iframe")).toBeHidden();
  await stuk.locator("summary").click();
  await expect(stuk.locator("iframe")).toBeVisible();
  const link = stuk.getByRole("link", { name: /^Downloaden: / });
  const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
  expect(readFileSync((await download.path())!).subarray(0, 5).toString()).toBe("%PDF-");
  // Title, arrow and button never overlap, also on devices with a much wider font
  const botsingen = () => page.locator(".music-item").evaluateAll((items) => items.filter((i) => {
    const knop = i.querySelector(".music-download")!.getBoundingClientRect();
    return [".music-title", ".music-toggle-icon"].some((s) => i.querySelector(s)!.getBoundingClientRect().right > knop.left);
  }).length);
  expect(await botsingen()).toBe(0);
  await page.addStyleTag({ content: ".music-item * { font-family: monospace !important; letter-spacing: 0.08em; }" });
  expect(await botsingen(), "met een breed lettertype").toBe(0);
});
