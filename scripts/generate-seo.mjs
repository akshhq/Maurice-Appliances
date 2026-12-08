
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, categoryPath, productPath } from "../assets/js/core/seo.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const source = await readFile(join(root, "assets/js/data/products.js"), "utf8");
const { ALL_PRODUCTS, CATEGORIES, PRODUCTS_BY_CAT } =
  await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
})[c]);
const url = (path) => new URL(path, SITE_URL).href;
const categories = CATEGORIES.filter(({ id }) => PRODUCTS_BY_CAT[id]?.length);
const images = new Set(ALL_PRODUCTS.map((p) => p.image).filter(Boolean));
await Promise.all([...images].map((path) => readFile(join(root, path))));

const pages = ["", "products.html"];
for (const folder of ["company", "contact", "dealers", "legal", "support"]) {
  const names = await readdir(join(root, folder));
  for (const name of names.filter((n) => n.endsWith(".html")).sort()) {
    const path = folder + "/" + name;
    const page = await readFile(join(root, path), "utf8");
    if (!/<meta\s+name=["']robots["'][^>]*content=["'][^"']*\bnoindex\b/i.test(page)) pages.push(path);
  }
}
const locs = [...pages, ...categories.map((c) => categoryPath(c.id)), ...ALL_PRODUCTS.map(productPath)];
if (new Set(locs).size !== locs.length) throw new Error("Duplicate sitemap URL");
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...locs.map((path) => "  <url><loc>" + escape(url(path)) + "</loc></url>"),
  "</urlset>",
  "",
].join("\n");

const lines = [
  "      <!-- BEGIN GENERATED CATALOGUE DIRECTORY -->",
  '      <section class="wrap section" aria-labelledby="catalogue-directory-title">',
  '        <h2 id="catalogue-directory-title">Browse appliances by category</h2>',
  '        <p>Find a Maurice model and open its specifications, listed MRP and enquiry options.</p>',
  ...categories.flatMap(({ id, name }) => [
    "        <details>",
    "          <summary>" + escape(name) + " (" + PRODUCTS_BY_CAT[id].length + " models)</summary>",
    '          <p><a href="' + escape(categoryPath(id)) + '">View all ' + escape(name) + "</a></p>",
    "          <ul>",
    ...PRODUCTS_BY_CAT[id].map((p) => '            <li><a href="' + escape(productPath(p)) + '">' + escape(p.title) + "</a></li>"),
    "          </ul>",
    "        </details>",
  ]),
  "      </section>",
  "      <!-- END GENERATED CATALOGUE DIRECTORY -->",
];
const productsFile = join(root, "products.html");
const existing = (await readFile(productsFile, "utf8")).replace(/\r\n/g, "\n");
const boundary = /      <!-- BEGIN GENERATED CATALOGUE DIRECTORY -->[\s\S]*?      <!-- END GENERATED CATALOGUE DIRECTORY -->/;
const directory = lines.join("\n");
const updated = boundary.test(existing) ? existing.replace(boundary, () => directory)
  : existing.replace("    </main>", directory + "\n    </main>");
if (!updated.includes(directory)) throw new Error("Could not find catalogue directory insertion point");
const check = process.argv.includes("--check");
if (check) {
  const currentSitemap = (await readFile(join(root, "sitemap.xml"), "utf8")).replace(/\r\n/g, "\n");
  if (existing !== updated || currentSitemap !== sitemap) throw new Error("SEO files out of date; run node scripts/generate-seo.mjs");
} else {
  await writeFile(productsFile, updated, "utf8");
  await writeFile(join(root, "sitemap.xml"), sitemap, "utf8");
}
console.log(locs.length + " unique sitemap URLs; " + ALL_PRODUCTS.length + " crawlable product links; " + images.size + " referenced images found.");
