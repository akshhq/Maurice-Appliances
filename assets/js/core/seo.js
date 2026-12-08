
export const SITE_URL = "https://www.mauriceappliances.in/";
export const SITE_NAME = "Maurice Appliances";

export function canonicalURL(path) {
  return new URL(path, SITE_URL).href;
}

export function setPageSEO({ title, description, path, image, index = true, schema = [] }) {
  document.title = title;
  const head = document.head;
  function upsert(selector, tag, attrs) {
    let node = head.querySelector(selector);
    if (!node) {
      node = document.createElement(tag);
      head.appendChild(node);
    }
    for (const [name, value] of Object.entries(attrs)) {
      node.setAttribute(name, value);
    }
    return node;
  }
  function meta(key, name, content) {
    upsert("meta[" + key + '="' + name + '"]', "meta", { [key]: name, content });
  }

  meta("name", "description", description);
  meta("name", "robots", index ? "index, follow" : "noindex, follow");
  meta("property", "og:site_name", SITE_NAME);
  meta("property", "og:title", title);
  meta("property", "og:description", description);
  meta("property", "og:type", schema.some((entry) => entry["@type"] === "Product") ? "product" : "website");
  if (path) {
    const url = canonicalURL(path);
    upsert('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    meta("property", "og:url", url);
  } else {
    head.querySelector('link[rel="canonical"]')?.remove();
    head.querySelector('meta[property="og:url"]')?.remove();
  }
  if (image) {
    const url = canonicalURL(image);
    meta("property", "og:image", url);
    meta("property", "og:image:alt", title);
    meta("name", "twitter:card", "summary_large_image");
  } else {
    head.querySelector('meta[property="og:image"]')?.remove();
    head.querySelector('meta[property="og:image:alt"]')?.remove();
    head.querySelector('meta[name="twitter:card"]')?.remove();
  }
  if (schema.length) {
    const node = upsert("#maurice-page-schema", "script", { id: "maurice-page-schema", type: "application/ld+json" });
    node.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": schema });
  } else {
    head.querySelector("#maurice-page-schema")?.remove();
  }
}

export function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: canonicalURL(path),
    })),
  };
}

export function categoryPath(category) {
  return "products.html" + (category ? "?cat=" + encodeURIComponent(category) : "");
}

export function productPath(product) {
  return "product.html?cat=" + encodeURIComponent(product.cat) + "&model=" + encodeURIComponent(product.slug);
}
