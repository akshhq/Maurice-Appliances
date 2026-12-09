import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const folders = ["", "company", "contact", "dealers", "legal", "support"];
const parts = [
  /<header\b[^>]*\bid="nav"[^>]*>[\s\S]*?<\/header>/,
  /<div\b[^>]*\bid="mobileMenu"[^>]*>[\s\S]*?^    <\/div>/m,
];
const data = fs.readFileSync("assets/js/data/products.js");
const { PRODUCTS_BY_CAT } = await import("data:text/javascript;base64," + data.toString("base64"));
const featuredSlug = "lava-digital-glass-line-25l-25-ltr-glass-lined-lava-digital";
const featured = PRODUCTS_BY_CAT["water-heaters"].find((product) => product.slug === featuredSlug);
assert.ok(Number.isFinite(featured?.mrp), "Missing verified featured price");
const featuredPrice = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(featured.mrp);
const homepage = fs.readFileSync("index.html", "utf8").replaceAll("\r\n", "\n");
const source = parts.map((pattern) => {
  const match = homepage.match(pattern);
  assert.ok(match, "Missing navbar or mobile drawer in index.html");
  const markup = match[0].replace(/\s+aria-current="page"/g, "");
  if (!markup.includes('id="mobileMenu"')) {
    assert.ok(featured.image && fs.existsSync(featured.image), "Missing flagship photo");
    return markup.replace(/(<img class="mega__promo-image" src=")[^"]+(")/, (_, start, end) =>
      start + featured.image + end).replace(/(<p class="mega__promo-price">)[^<]*(<\/p>)/, (_, open, close) =>
      open + featuredPrice + " MRP" + close);
  }
  return markup.replace(/(<a href="products\.html\?cat=([^"]+)"[^>]*>)([^<]+?)(?: <span>\d+<\/span>)?(<\/a)/g,
    (_, open, category, label, close) => {
      assert.ok(PRODUCTS_BY_CAT[category]?.length, "Unknown mobile category: " + category);
      return open + label.trimEnd() + " <span>" + PRODUCTS_BY_CAT[category].length + "</span>" + close;
    });
});
const knownRoutes = new Map([
  ["category.html", "products.html"],
  ["product.html", "products.html"],
]);
const checkOnly = process.argv.includes("--check");
const issues = [];
let pages = 0;
for (const folder of folders) {
  for (const name of fs.readdirSync(folder || ".")) {
    if (!name.endsWith(".html")) continue;
    const file = folder ? folder + "/" + name : name;
    const original = fs.readFileSync(file, "utf8");
    const lineEnding = original.includes("\r\n") ? "\r\n" : "\n";
    let body = original.replaceAll("\r\n", "\n");
    if (!parts.some((pattern) => pattern.test(body))) continue;
    pages++;
    for (const [i, pattern] of parts.entries()) {
      assert.ok(pattern.test(body), "Missing navigation part: " + file);
      const expected = source[i].replace(/\b(href|src)="([^"]+)"/g, (full, attribute, target) => {
        if (/^(?:#|\/|[a-z][a-z0-9+.-]*:)/i.test(target)) return full;
        const local = target.split(/[?#]/, 1)[0];
        assert.ok(fs.existsSync(path.normalize(local)), "Broken nav URL: " + target);
        const current = attribute === "href" && !/[?#]/.test(target) &&
          (local === file || (i === 0 && knownRoutes.get(file) === local));
        return attribute + '="' + (folder ? "../" : "") + target + '"' + (current ? ' aria-current="page"' : "");
      });
      body = body.replace(pattern, () => expected);
    }
    body = body.replace(/(assets\/css\/style\.css\?v=)[\d.]+/, (_, prefix) => prefix + "3.7")
      .replace(/(assets\/js\/app\.js\?v=)[\d.]+/, (_, prefix) => prefix + "3.4");
    if (body.replaceAll("\n", lineEnding) !== original) {
      if (checkOnly) issues.push(file);
      else fs.writeFileSync(file, body.replaceAll("\n", lineEnding), "utf8");
    }
  }
}
assert.ok(pages > 0, "No pages checked");
if (issues.length) {
  console.error("Navigation differs in: " + issues.join(", "));
  process.exitCode = 1;
} else {
  console.log("Shared desktop and mobile navigation verified across " + pages + " pages.");
}
