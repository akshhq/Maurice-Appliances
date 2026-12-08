/** Homepage catalogue preview. Keep native controls stable as results update. */
import { CATEGORIES, PRODUCTS_BY_CAT } from "../data/products.js?v=3.0";
import { escapeHTML, formatINR, getCategoryIconSvg, renderProductVisual } from "../core/catalog-utils.js?v=3.0";

const PREVIEW_LIMIT = 3;
const details = (product) =>
  [product.capacity, product.wattage ? product.wattage + " W" : ""].filter(Boolean);

function renderMatch(product, categoryId) {
  const href = "product.html?cat=" + encodeURIComponent(categoryId) +
    "&amp;model=" + encodeURIComponent(product.slug);
  const spec = escapeHTML(details(product).join(" · "));
  const price = formatINR(product.mrp);
  const hasMRP = Number.isFinite(product.mrp) && product.mrp > 0;

  return `
    <li>
      <a class="product-finder__match" href="${href}">
        <span class="product-finder__thumb">
          ${renderProductVisual(product, "", true)}
        </span>
        <span class="product-finder__info">
          <span class="product-finder__name">${escapeHTML(product.title)}</span>
          ${spec ? '<span class="product-finder__spec">' + spec + '</span>' : ""}
          <span class="product-finder__price">${hasMRP ? "MRP " : ""}${escapeHTML(price)}</span>
        </span>
      </a>
    </li>`;
}

export function initProductFinder() {
  const container = document.getElementById("productFinderApp");
  if (!container || container.dataset.finderReady) return;

  const categories = CATEGORIES.filter(({ id }) => PRODUCTS_BY_CAT[id]?.length);
  if (!categories.length) return;

  const categoryGroup = container.querySelector("#finder-categories");
  const spec = container.querySelector("#finder-spec");
  const results = container.querySelector("#finder-results");
  const status = container.querySelector("#finder-status");
  const browse = container.querySelector("#finder-browse");
  const option = (text, value) => new Option(text, value);

  let categoryId = categories.find(({ id }) => id === "water-heaters")?.id || categories[0].id;
  categoryGroup.innerHTML = categories.map(({ id, name }) =>
    '<button type="button" class="product-finder__category" data-cat="' + escapeHTML(id) +
    '" aria-controls="finder-results" aria-pressed="false">' + getCategoryIconSvg(id) +
    '<span>' + escapeHTML(name) + '</span></button>').join("");
  const buttons = [...categoryGroup.querySelectorAll("button")];

  function renderMatches() {
    const products = PRODUCTS_BY_CAT[categoryId];
    const matches = spec.value ? products.filter((p) => details(p).includes(spec.value)) : products;
    const preview = matches.slice(0, PREVIEW_LIMIT);
    const summary = matches.length === 1 ? "1 model" : matches.length + " models";
    status.textContent = preview.length < matches.length ? "Showing " + preview.length + " of " + summary : summary;
    results.innerHTML = preview.map((product) => renderMatch(product, categoryId)).join("");
  }

  function updateCategory() {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.cat === categoryId));
    }
    const products = PRODUCTS_BY_CAT[categoryId];
    const options = [...new Set(products.flatMap(details))]
      .sort((a, b) => String(a).localeCompare(String(b), "en-IN", { numeric: true }));

    spec.replaceChildren(option(options.length ? "Any capacity or power" : "No listed capacity or power", ""),
      ...options.map((value) => option(value, value)));
    spec.disabled = !options.length;
    browse.href = "products.html?cat=" + encodeURIComponent(categoryId);
    renderMatches();
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.dataset.cat === categoryId) return;
      categoryId = button.dataset.cat;
      updateCategory();
    });
  }
  spec.addEventListener("change", renderMatches);
  updateCategory();
  container.dataset.finderReady = "true";
  container.hidden = false;
}
