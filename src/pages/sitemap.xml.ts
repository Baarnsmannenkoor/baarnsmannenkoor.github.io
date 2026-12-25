import type { APIRoute } from "astro";

// Every page in this folder is listed, except the ones search engines should skip.
const SKIP = ["404", "leden", "bestuur"];

export const GET: APIRoute = ({ site }) => {
  const urls = Object.keys(import.meta.glob("./*.astro"))
    .map((file) => file.slice(2, -".astro".length))
    .filter((name) => !SKIP.includes(name))
    .map((name) => new URL(name === "index" ? "/" : `/${name}/`, site).href)
    .sort();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
