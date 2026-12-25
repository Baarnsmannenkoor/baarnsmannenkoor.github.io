import type { Page } from "@playwright/test";

export const PAGES = [
  "/", "/events", "/history", "/conductor", "/media",
  "/membership", "/friends", "/contact", "/leden", "/bestuur",
];

/** Keep tests offline: nothing leaves the machine (no mail, no YouTube, no ticket shop). */
export async function blockExternal(page: Page) {
  await page.route(
    (url) => !["localhost", "127.0.0.1", new URL(process.env.BASE_URL ?? "http://localhost").hostname].includes(url.hostname),
    (route) => route.abort(),
  );
}

/** Scroll through the page so lazy images load. */
export async function loadLazyImages(page: Page) {
  await page.evaluate(async () => {
    document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
    await Promise.all(
      [...document.images].map((i) =>
        i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }),
      ),
    );
  });
}
