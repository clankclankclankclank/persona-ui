// Saves every page as its own HTML file after `vite build`, so search engines can read it without running the app.
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "vite";

const { homepage } = JSON.parse(readFileSync("registry.json", "utf8"));
const site = homepage.replace(/\/$/, "");
const shell = readFileSync("dist/index.html", "utf8");
const home = { title: shell.match(/<title>(.*)<\/title>/)[1], about: shell.match(/name="description" content="(.*?)"/)[1] };
const safe = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const server = await createServer({ logLevel: "error", server: { middlewareMode: true, ws: false, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true } });
try {
  const pages = (await server.ssrLoadModule("/src/prerender.tsx")).render();
  mkdirSync("dist/components", { recursive: true });
  for (const { path, title, about, html } of pages) {
    const page = shell
      .replaceAll(home.title, () => safe(title))
      .replace('property="og:title" content="Persona UI"', () => `property="og:title" content="${safe(title)}"`)
      .replaceAll(home.about, () => safe(about))
      .replaceAll(`${site}/"`, () => `${site}${path}"`)
      .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
    assert.ok(page.includes(`<title>${safe(title)}</title>`) && page.includes(`rel="canonical" href="${site}${path}"`) && page.includes("<h1"), path);
    writeFileSync(path === "/" ? "dist/index.html" : `dist${path}.html`, page);
  }
  writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(({ path }) => `  <url><loc>${site}${path}</loc></url>`).join("\n")}\n</urlset>\n`);
  console.log(`Saved ${pages.length} pages`);
} finally {
  await server.close();
}
