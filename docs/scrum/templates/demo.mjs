// Elke stap: story, title, say (wat je vertelt), run (laat het zien en controleer het).
// Opties: phone: true (telefoonscherm), video: true (filmpje opnemen).
import { expect } from "@playwright/test";

export default [
  {
    story: "K-xx",
    title: "Wat je ziet",
    say: "Wat je erbij vertelt.",
    async run(page) {
      await page.goto("/");
      await expect(page.locator("h1")).toBeVisible();
    },
  },
];
