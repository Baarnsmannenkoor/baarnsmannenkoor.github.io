import { createHash } from "node:crypto";
import { expect } from "@playwright/test";

const naar = (page, selector) =>
  page.locator(selector).first().evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));

export default [
  {
    story: "K-02",
    title: "Contact: de kaartknop is te zien",
    say: "Eerst stond hier een leeg blauw vlak: de knop was donkerblauw op donkerblauw.",
    async run(page) {
      await page.goto("/contact");
      await naar(page, ".map-placeholder");
      await expect(page.getByRole("link", { name: /Bekijk in Google Maps/ })).toBeInViewport();
    },
  },
  {
    story: "K-02",
    title: "Homepage: leesbare tekst, zelfde uitstraling",
    say: "Goudkleurige tekst op wit is iets donkerder. De knoppen en het blauw zijn gelijk gebleven.",
    async run(page) {
      await page.goto("/");
      await naar(page, "#news-heading");
      await expect(page.locator(".news-meta").first()).toBeInViewport();
    },
  },
  {
    story: "K-02",
    title: "Voettekst op de telefoon",
    say: "De kleine lettertjes onderaan waren bijna onzichtbaar en zijn nu te lezen.",
    phone: true,
    async run(page) {
      await page.goto("/");
      await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
      await expect(page.locator(".footer-bottom")).toBeInViewport();
    },
  },
  {
    story: "K-02",
    title: "Ledenpagina op de telefoon: stuk openen",
    say: "De downloadknop zat in de uitklapknop, wat niet werkt met een schermlezer. Nu staan ze naast elkaar.",
    phone: true,
    video: true,
    async run(page) {
      // Same trick as the tests: swap in a test password, the real one is never needed.
      const hash = createHash("sha256").update("demo").digest("hex");
      await page.route("**/leden", async (r) => {
        const res = await r.fetch();
        await r.fulfill({ response: res, body: (await res.text()).replace(/(PASSWORD_HASH = ")[0-9a-f]{64}/, `$1${hash}`) });
      });
      await page.goto("/leden");
      await page.locator("#pw-input").fill("demo");
      await page.getByRole("button", { name: "Inloggen" }).click();
      await page.locator(".music-item").first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
      await page.locator(".music-item summary").nth(1).click();
      await expect(page.locator(".music-item iframe").nth(1)).toBeVisible();
      await page.waitForTimeout(1200);
      await page.locator(".music-item summary").nth(1).click();
      await naar(page, ".music-item:nth-child(3)");
      await page.waitForTimeout(600);
    },
  },
  {
    story: "K-03",
    title: "Sitemap voor Google",
    say: "Alle acht openbare pagina's staan erin. De leden- en bestuurspagina niet.",
    async run(page) {
      const xml = await (await page.request.get("/sitemap.xml")).text();
      expect(xml.match(/<loc>/g)).toHaveLength(8);
      expect(xml).not.toMatch(/leden|bestuur/);
      await page.goto("/sitemap.xml");
    },
  },
  {
    story: "K-04",
    title: "Agenda: eerst Paradiso, het kerstconcert bij de terugblik",
    say: "Het kerstconcert van 20 december staat nu bij Eerdere concerten.",
    async run(page) {
      await page.goto("/events");
      await expect(page.locator("[data-agenda]")).toContainText("Paradiso Korendagen 2027");
      await expect(page.locator(".past-item").first()).toContainText("Alle kleuren van Kerst");
      await naar(page, "#past-heading");
      await expect(page.locator(".past-item").first()).toBeInViewport();
    },
  },
  {
    story: "K-01",
    title: "Contactformulier: verzenden, zonder echte mail",
    say: "De test vult het formulier in en onderschept de verzending. Zo weten we dat het werkt zonder het bestuur te mailen.",
    video: true,
    async run(page) {
      let verzonden = "";
      await page.route("https://formsubmit.co/**", (r) => {
        verzonden = r.request().postData() ?? "";
        return r.fulfill({ status: 302, headers: { location: new URL("/contact?bedankt=1", page.url()).href } });
      });
      await page.goto("/contact");
      await page.locator("#name").pressSequentially("Test Zanger", { delay: 40 });
      await page.locator("#email").pressSequentially("test@example.org", { delay: 30 });
      await page.locator("#subject").selectOption("lid-worden");
      await page.locator("#message").pressSequentially("Ik wil graag een keer meezingen.", { delay: 25 });
      await page.getByRole("button", { name: "Verstuur bericht" }).click();
      await expect(page.locator("#form-thanks")).toBeVisible();
      expect(verzonden).toContain("Test+Zanger");
      await page.waitForTimeout(800);
    },
  },
];
