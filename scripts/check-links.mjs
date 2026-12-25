/**
 * Checks every internal link, image, audio file and download in dist/ against the files on disk.
 * Run after `npm run build`: node scripts/check-links.mjs
 */
import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const files = globSync("dist/**/*.html");
if (!files.length) { console.error("Geen HTML in dist/. Draai eerst: npm run build"); process.exit(1); }
const missing = new Set();
let checked = 0;
for (const file of files) {
  const html = readFileSync(file, "utf8");
  for (const [, raw] of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const path = decodeURI(raw.replaceAll("&amp;", "&").replaceAll("&#38;", "&").split(/[?#]/)[0]);
    checked++;
    const target = join("dist", path);
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")));
    if (!ok) missing.add(`${file}: ${path}`);
  }
}
if (missing.size) { console.error([...missing].join("\n")); console.error(`${missing.size} kapotte verwijzing(en)`); process.exit(1); }
console.log(`${checked} interne verwijzingen in ${files.length} pagina's in orde`);
