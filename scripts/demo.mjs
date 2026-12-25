/**
 * Sprint demo runner. Plays the steps in docs/scrum/<sprint>/demo.mjs in a real browser.
 *
 *   node scripts/demo.mjs sprint-01           headless: screenshots + video in docs/scrum/<sprint>/demo/
 *   node scripts/demo.mjs sprint-01 --live    visible browser: press Enter in the terminal for the next step
 *
 * Needs a fresh `npm run build`. Use BASE_URL=https://baarnsmannenkoor.nl to demo the live site.
 */
import { spawn } from "node:child_process";
import { mkdirSync, renameSync } from "node:fs";
import { resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const [sprint, ...flags] = process.argv.slice(2);
if (!sprint) { console.error("Gebruik: node scripts/demo.mjs sprint-NN [--live]"); process.exit(1); }
const live = flags.includes("--live");
const dir = resolve("docs/scrum", sprint);
const out = resolve(dir, "demo");
mkdirSync(out, { recursive: true });
const { default: steps } = await import(pathToFileURL(resolve(dir, "demo.mjs")));

let server;
let base = process.env.BASE_URL;
if (!base) {
  const port = process.env.DEMO_PORT ?? "4398";
  base = `http://localhost:${port}`;
  server = spawn(process.execPath, ["node_modules/astro/astro.js", "preview", "--port", port], { stdio: "ignore" });
  for (let i = 0; ; i++) {
    if (await fetch(base).then((r) => r.ok, () => false)) break;
    if (i > 50) { server.kill(); throw new Error("Voorbeeldserver start niet. Is er een build in dist/?"); }
    await new Promise((r) => setTimeout(r, 200));
  }
}

const browser = await chromium.launch({ headless: !live });
const rl = live ? createInterface({ input: process.stdin, output: process.stdout }) : null;
let failed = false;
try {
  for (const [i, step] of steps.entries()) {
    const nr = String(i + 1).padStart(2, "0");
    const viewport = step.phone ? { width: 375, height: 812 } : { width: 1280, height: 800 };
    const context = await browser.newContext({
      viewport, locale: "nl-NL", timezoneId: "Europe/Amsterdam", baseURL: base,
      ...(live ? {} : { recordVideo: step.video ? { dir: out, size: viewport } : undefined }),
    });
    const page = await context.newPage();
    console.log(`\nStap ${nr} [${step.story}] ${step.title}\n  ${step.say}`);
    try {
      await step.run(page);
      console.log("  gecontroleerd: OK");
    } catch (e) {
      failed = true;
      console.error(`  MISLUKT: ${e.message.split("\n")[0]}`);
    }
    if (live) await rl.question("  Enter voor de volgende stap ");
    else await page.screenshot({ path: resolve(out, `${nr}.jpg`), type: "jpeg", quality: 72 });
    const video = page.video();
    await context.close();
    if (video) renameSync(await video.path(), resolve(out, `${nr}.webm`));
  }
} finally {
  rl?.close();
  await browser.close();
  server?.kill();
}
process.exit(failed ? 1 : 0);
