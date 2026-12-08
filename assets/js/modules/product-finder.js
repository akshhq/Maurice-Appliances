/**
 * Browse source-backed catalogue entries by category and known specification.
 */
import { CATEGORIES, PRODUCTS_BY_CAT } from "../data/products.js?v=3.0";
import { escapeHTML, getCategoryIconSvg, renderProductCard } from "../core/catalog-utils.js?v=3.0";
import { initReveals } from "../core/scroll.js?v=3.0";

export function initProductFinder() {
  const container = document.getElementById("productFinderApp");
  if (!container || container.dataset.finderReady) return;
  container.dataset.finderReady = "true";
  const categories = CATEGORIES.filter(({ id }) => PRODUCTS_BY_CAT[id]?.length);
  if (!categories.length) {
    container.innerHTML = '<p>No products are currently listed.</p>';
    return;
  }
  let category = categories.find(({ id }) => id === "water-heaters") || categories[0];
  let specificationIndex = -1;

  function render(focusTarget) {
    const products = PRODUCTS_BY_CAT[category.id];
    const details = (product) => [product.capacity, product.wattage ? product.wattage + " W" : ""].filter(Boolean);
    const options = [...new Set(products.flatMap(details))]
      .sort((a, b) => String(a).localeCompare(String(b), "en-IN", { numeric: true }));
    const selected = options[specificationIndex];
    const matches = selected ? products.filter((product) => details(product).includes(selected)) : products;
    const cards = matches.slice(0, 3).map((product) => renderProductCard(product)).join("");
    const url = "products.html?cat=" + encodeURIComponent(category.id);
    container.innerHTML = `
      <div class="finder-card">
        <div class="finder-header">
          <span class="eyebrow">Product Finder</span>
          <h2>Find Your ${escapeHTML(category.name)}</h2>
          <p class="text-muted">Explore models using capacities and power ratings listed in the catalogue.</p>
        </div>
        <div class="finder-step">
          <p class="finder-step__title"><span class="step-num">1</span> Select an appliance category</p>
          <div class="finder-cat-chips">
            ${categories.map(({ id, name }) => `
              <button type="button" class="finder-cat-btn ${id === category.id ? "active" : ""}" data-cat="${id}" aria-pressed="${id === category.id}">
                ${getCategoryIconSvg(id)}
                <span>${escapeHTML(name)}</span>
              </button>`).join("")}
          </div>
        </div>
        <div class="finder-step">
          <label class="finder-step__title" for="finder-spec"><span class="step-num">2</span> Filter by a listed specification</label>
          <select id="finder-spec" class="form-input">
            <option value="-1">All specifications</option>
            ${options.map((option, i) => `<option value="${i}" ${i === specificationIndex ? "selected" : ""}>${escapeHTML(option)}</option>`).join("")}
          </select>
        </div>
        <div class="finder-step" style="border-bottom:none">
          <p class="finder-step__title"><span class="step-num">3</span> ${Math.min(3, matches.length)} of ${matches.length} matching models</p>
          <div class="finder-recs-grid">${cards}</div>
          <a href="${url}" class="btn btn--xs btn--ghost">Browse all ${escapeHTML(category.name)}</a>
        </div>
      </div>`;

    container.querySelectorAll(".pcard").forEach((card) => card.classList.add("in-view"));
    initReveals();
    container.querySelectorAll(".finder-cat-btn").forEach((button) => {
      button.addEventListener("click", () => {
        category = categories.find(({ id }) => id === button.dataset.cat);
        specificationIndex = -1;
        render(".finder-cat-btn.active");
      });
    });
    container.querySelector("#finder-spec").addEventListener("change", (event) => {
      specificationIndex = Number(event.target.value);
      render("#finder-spec");
    });
    if (focusTarget) container.querySelector(focusTarget)?.focus({ preventScroll: true });
  }
  render();
}
