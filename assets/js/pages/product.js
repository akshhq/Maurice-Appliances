/**
 * MAURICE APPLIANCES — Dedicated Product Detail Page (PDP) Controller
 * Amazon-Inspired Layout: Left Media Gallery + Middle Bullets & Specs + Right Sticky Buy/Inquiry Box,
 * Frequently Bought Together Bundle, Interactive Pincode Checker, Variant Matrix & Reviews.
 */

import {
  PRODUCTS_BY_CAT,
  getProductBySlug,
  getCategory,
  getRelatedProducts,
} from "../data/products.js?v=3.0";
import {
  formatINR,
  formatDimensions,
  escapeHTML,
  renderProductVisual,
  renderProductCard,
  getModelVariants,
} from "../core/catalog-utils.js?v=3.0";
import { initReveals } from "../core/scroll.js?v=3.0";
import { breadcrumbSchema, canonicalURL, categoryPath, productPath, setPageSEO } from "../core/seo.js";

let initialized = false;

export function initProductDetailPage() {
  const pdpApp = document.getElementById("pdpApp");
  if (!pdpApp || initialized) return;
  initialized = true;

  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get("cat") || "";
  const modelParam = urlParams.get("model") || urlParams.get("id") || "";

  let currentVariant = getProductBySlug(modelParam, catParam);
  if (!currentVariant || (catParam && currentVariant.cat !== catParam)) {
    setPageSEO({
      title: "Product not found | Maurice Appliances",
      description: "This link does not match a listed Maurice appliance.",
      index: false,
    });
    pdpApp.innerHTML = `<section class="wrap section">
      <h1>Product not found</h1>
      <p>This link no longer matches a product in the catalogue.</p>
      <a href="products.html" class="btn">Browse the catalogue</a>
    </section>`;
    return;
  }

  function renderPDP() {
    const category = getCategory(currentVariant.cat) || {
      name: "Home Appliances",
      id: currentVariant.cat,
    };
    const related = getRelatedProducts(
      currentVariant.cat,
      currentVariant.slug,
      3,
    );
    const adjacentVariants = (PRODUCTS_BY_CAT[currentVariant.cat] || [])
      .filter((p) => p.slug !== currentVariant.slug)
      .slice(0, 2);
    const modelVariants = getModelVariants(
      currentVariant,
      PRODUCTS_BY_CAT[currentVariant.cat] || [],
    );

    const mrp = currentVariant.mrp;
    const hasPrice = Number.isFinite(mrp) && mrp > 0;
    const priceLabel = (p) => Number.isFinite(p.mrp) && p.mrp > 0 ? formatINR(p.mrp) : "Ask for MRP";
    const features = currentVariant.specs || [];
    const rows = [
      ["Model", currentVariant.model],
      ["Product name", currentVariant.title],
      ["Product category", category.name],
      ["Rated power", currentVariant.wattage ? currentVariant.wattage + " W" : null],
      ["Capacity / size", currentVariant.capacity],
      ["Heating element", currentVariant.elementType],
      ["Dimensions (L × W × H)", formatDimensions(currentVariant.dim)],
      ["Electrical supply", currentVariant.voltage],
      ["Gross weight", currentVariant.weight],
      ["Net weight", currentVariant.netWeight],
      ["Warranty", currentVariant.warranty],
    ].filter(([, value]) => value);

    const productName = currentVariant.title;
    const path = productPath(currentVariant);
    const details = [currentVariant.capacity, currentVariant.wattage ? currentVariant.wattage + " W" : ""]
      .filter((value) => value && !productName.toLowerCase().includes(String(value).toLowerCase()));
    const description = "Explore the Maurice " + productName + (details.length ? " (" + details.join(", ") + ")" : "")
      + ". See model specifications and enquire about availability.";
    const productSchema = {
      "@type": "Product",
      "@id": canonicalURL(path) + "#product",
      url: canonicalURL(path),
      name: "Maurice " + productName,
      model: currentVariant.model,
      category: category.name,
      description,
      brand: { "@type": "Brand", name: "Maurice" },
      ...(currentVariant.image ? { image: [canonicalURL(currentVariant.image)] } : {}),
    };
    setPageSEO({
      title: productName + " | Maurice Appliances",
      description,
      path,
      image: currentVariant.image,
      schema: [
        productSchema,
        breadcrumbSchema([
          ["Home", ""],
          ["Products", categoryPath()],
          [category.name, categoryPath(category.id)],
          [productName, path],
        ]),
      ],
    });

    pdpApp.innerHTML = `
      <!-- Breadcrumbs -->
      <section class="phero" style="padding-bottom:0;border-bottom:none">
        <div class="wrap">
          <nav class="bc" aria-label="Breadcrumbs">
            <a href="index.html">Home</a>
            <span class="bc__sep">/</span>
            <a href="products.html">Products</a>
            <span class="bc__sep">/</span>
            <a href="products.html?cat=${encodeURIComponent(category.id)}">${category.name}</a>
            <span class="bc__sep">/</span>
            <span class="bc__cur">${escapeHTML(currentVariant.model)}</span>
          </nav>
        </div>
      </section>

      <!-- Above the Fold: Amazon-Inspired 3-Column PDP Grid -->
      <section class="wrap pdp" id="overview">
        <div class="pdp__grid">
          <!-- 1. LEFT COLUMN: Media Gallery -->
          <div class="pdp__visual">
            <div class="pdp__stage" id="pdpStage">
              <div id="pdpMainImageWrap" class="pdp__image-container">
                ${renderProductVisual(currentVariant, "pdp__image", false)}
              </div>
            </div>
            
            ${
              currentVariant.gallery && currentVariant.gallery.length > 1
                ? `
              <div class="pdp__thumbs" id="pdpThumbs" role="tablist" aria-label="Product Image Gallery">
                ${currentVariant.gallery
                  .map(
                    (imgSrc, idx) => `
                  <button type="button" class="pdp__thumb ${idx === 0 ? "active" : ""}" data-src="${imgSrc}" data-index="${idx}" aria-label="View Image ${idx + 1}">
                    <img src="${imgSrc}" alt="${escapeHTML(currentVariant.model)} shot ${idx + 1}" loading="lazy">
                  </button>
                `,
                  )
                  .join("")}
              </div>
            `
                : ""
            }


          </div>

          <!-- 2. MIDDLE COLUMN: Product Core Details (Amazon Style) -->
          <div class="pdp__info">


            <a href="products.html?cat=${encodeURIComponent(category.id)}" class="pdp__brand-kicker">
              <span>Visit the Maurice Official Store</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            
            <h1 class="pdp__title">Maurice ${escapeHTML(currentVariant.title)} (${escapeHTML(currentVariant.model)})</h1>

            <div class="pdp__deal-box">
              <div class="pdp__deal-header">
                <span class="pdp__price">${hasPrice ? "MRP " + priceLabel(currentVariant) : "Ask for MRP"}</span>
              </div>
            </div>

            <!-- Mobile 2x2 Key Specs Summary (Screen 3 of Mobile Redesign) -->
            <div class="pdp__mobile-specs" aria-label="Key Specifications">
              <div class="pdp__mobile-spec-card">
                <span class="pdp__mobile-spec-label">Capacity</span>
                <span class="pdp__mobile-spec-val">${escapeHTML(currentVariant.capacity || "Standard")}</span>
              </div>
              <div class="pdp__mobile-spec-card">
                <span class="pdp__mobile-spec-label">Power</span>
                <span class="pdp__mobile-spec-val">${currentVariant.wattage ? escapeHTML(currentVariant.wattage + " W") : "—"}</span>
              </div>
              <div class="pdp__mobile-spec-card">
                <span class="pdp__mobile-spec-label">Element / Build</span>
                <span class="pdp__mobile-spec-val">${escapeHTML(currentVariant.elementType || category.name)}</span>
              </div>
              <div class="pdp__mobile-spec-card">
                <span class="pdp__mobile-spec-label">Warranty</span>
                <span class="pdp__mobile-spec-val">${escapeHTML(currentVariant.warranty || "Manufacturer")}</span>
              </div>
            </div>

            <!-- Capacity / Wattage Variant Selector -->
            ${
              modelVariants.length > 1
                ? `
            <div class="pdp__variants">
              <p class="pdp__variants-label">Select Capacity / Variant:</p>
              <div class="pdp__variants-chips">
                ${modelVariants
                  .map(
                    (p) => `
                  <button type="button" class="variant-chip ${p.slug === currentVariant.slug ? "active" : ""}" data-slug="${p.slug}">
                    <b>${escapeHTML(p.model)}</b>
                    <span>${p.capacity || (p.wattage ? p.wattage + "W" : priceLabel(p))}</span>
                  </button>
                `,
                  )
                  .join("")}
              </div>
            </div>
            `
                : ""
            }

          </div>

          <!-- 3. RIGHT COLUMN: Amazon Buy / Inquiry Box Panel -->
          <div class="pdp__buy-box-col">
            <div class="pdp__buy-box">
              <p>Ask Maurice or an authorized dealer to confirm stock and delivery.</p>

              <!-- Action Buttons -->
              <div class="pdp__buy-actions">
                <button type="button" class="btn btn--lg open-inquiry-btn" data-model="${escapeHTML(currentVariant.model)} - ${escapeHTML(currentVariant.title)}" data-mrp="${hasPrice ? mrp : ''}">
                  <span>Ask about availability</span>
                  <svg class="arrow" width="15" height="15" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>

                <a href="https://wa.me/919816591699?text=${encodeURIComponent("Hi Maurice Team, I am interested in " + currentVariant.model + " (" + currentVariant.title + "). Please share trade quotation.")}" target="_blank" rel="noopener noreferrer" class="pdp__whatsapp-btn">
                  <svg viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                  <span>WhatsApp Trade Connect</span>
                </a>

                <a href="dealers/dealers.html" class="btn btn--ghost btn--sm" style="width:100%;margin-top:4px">
                  <span>Call to find a dealer</span>
                </a>
              </div>



              <button type="button" class="btn btn--sm btn--ghost" id="printSpecSheetBtn" style="width:100%;margin-top:var(--s-3)">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z"/></svg>
                <span>Print specifications</span>
              </button>
            </div>
          </div>
        </div>
      </section>


      <!-- Sticky Secondary Navigation Bar (LG & Amazon Hybrid) -->
      <nav class="pdp-nav-bar" id="pdpStickyNav" aria-label="Product Sections Navigation">
        <div class="wrap pdp-nav-bar__inner">
          <div class="pdp-nav-bar__product-hint">
            <strong>${escapeHTML(currentVariant.model)}</strong>
            <span>${priceLabel(currentVariant)}</span>
          </div>
          <div class="pdp-nav-bar__links">
            <a href="#overview" class="pdp-nav-link active">Overview</a>
            <a href="#specifications" class="pdp-nav-link">Specifications</a>
            ${features.length ? '<a href="#features" class="pdp-nav-link">Features</a>' : ""}
            ${adjacentVariants.length ? '<a href="#comparison" class="pdp-nav-link">Compare Models</a>' : ""}
            <a href="#warranty-service" class="pdp-nav-link">Warranty & Support</a>
          </div>
          <button type="button" class="btn btn--sm open-inquiry-btn" data-model="${escapeHTML(currentVariant.model)} - ${escapeHTML(currentVariant.title)}" data-mrp="${hasPrice ? mrp : ''}">Inquire Now</button>
        </div>
      </nav>

      <!-- Section: Comprehensive Specifications Table -->
      <section class="section" id="specifications" style="background:var(--paper)">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">Technical Architecture</span>
            <h2>Comprehensive Specifications</h2>
            <div class="ember-rule"></div>
          </div>
          <div class="specgrid">
            <table class="spectable">
              <tbody>
                ${rows.map(([label, value]) => `<tr><th scope="row">${label}</th><td>${escapeHTML(value)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      ${features.length ? `
        <section class="section" id="features">
          <div class="wrap">
            <div class="section-head">
              <h2>Product Features</h2>
              <div class="ember-rule"></div>
            </div>
            <ul class="pdp__bullets">
              ${features.map((feature) => `<li class="pdp__bullet-item">${escapeHTML(feature)}</li>`).join("")}
            </ul>
          </div>
        </section>
      ` : ""}

      <!-- Section: Amazon-Style Compare with Similar Items Table -->
      ${
        adjacentVariants.length > 0
          ? `
      <section class="section" id="comparison" style="background:var(--paper)">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">Direct Model Comparison</span>
            <h2>Compare with Similar ${category.name} Models</h2>
            <div class="ember-rule"></div>
          </div>

          <div class="compare-table-wrap">
            <table class="compare-table">
              <thead>
                <tr>
                  <th style="width:220px;text-align:left">Feature Metric</th>
                  <th class="current-model-th">
                    <span class="badge badge--red" style="margin-bottom:6px">Current Selection</span>
                    <strong>${escapeHTML(currentVariant.model)}</strong>
                  </th>
                  ${adjacentVariants
                    .map(
                      (v) => `
                    <th>
                      <strong>${escapeHTML(v.model)}</strong>
                      <div style="margin-top:6px">
                        <button type="button" class="btn btn--xs switch-variant-btn" data-slug="${v.slug}">Switch to this</button>
                      </div>
                    </th>
                  `,
                    )
                    .join("")}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>MRP Price</td>
                  <td class="current-model-th"><strong>${priceLabel(currentVariant)}</strong></td>
                  ${adjacentVariants.map((v) => `<td>${priceLabel(v)}</td>`).join("")}
                </tr>
                <tr>
                  <td>Capacity / Size</td>
                  <td class="current-model-th">${currentVariant.capacity || "Not listed"}</td>
                  ${adjacentVariants.map((v) => `<td>${v.capacity || "Not listed"}</td>`).join("")}
                </tr>
                <tr>
                  <td>Power Rating</td>
                  <td class="current-model-th">${currentVariant.wattage ? currentVariant.wattage + "W" : "Not listed"}</td>
                  ${adjacentVariants.map((v) => `<td>${v.wattage ? v.wattage + "W" : "Not listed"}</td>`).join("")}
                </tr>
                <tr>
                  <td>Warranty Term</td>
                  <td class="current-model-th"><strong>${currentVariant.warranty || "Not listed"}</strong></td>
                  ${adjacentVariants.map((v) => `<td>${v.warranty || "Not listed"}</td>`).join("")}
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      </section>
      `
          : ""
      }

      <!-- Section: Warranty & Service Hub Callout -->
      <section class="section" id="warranty-service" style="background:var(--paper)">
        <div class="wrap ctwo">
          <div>
            <span class="eyebrow">Peace of Mind Guarantee</span>
            <h2>Warranty & After-Sales Service</h2>
            <div class="prose">
              <p>Contact Maurice for warranty eligibility and service for this model.</p>
              ${currentVariant.warranty ? `<p><strong>Warranty:</strong> ${escapeHTML(currentVariant.warranty)}</p>` : ""}
              <p><a href="mailto:mauriceappliances@gmail.com">mauriceappliances@gmail.com</a></p>
            </div>
            <div style="display:flex;gap:var(--s-3);margin-top:var(--s-5);flex-wrap:wrap">
              <a href="support/warranty.html" class="btn">Register Warranty Online</a>
              <a href="support/service.html" class="btn btn--ghost">Book Service Call</a>
            </div>
          </div>

        </div>
      </section>

      <!-- Section: Related Products in Same Category -->
      ${
        related.length > 0
          ? `
      <section class="section">
        <div class="wrap">
          <div class="featured__head">
            <div class="section-head" style="margin-bottom:0">
              <span class="eyebrow">More in ${category.name}</span>
              <h2>You Might Also Consider</h2>
              <div class="ember-rule"></div>
            </div>
            <a href="products.html?cat=${encodeURIComponent(category.id)}" class="btn btn--ghost btn--sm">View All ${category.name}</a>
          </div>
          <div class="related__grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:var(--s-5)">
            ${related.map((rp) => renderProductCard(rp, { showCompare: true })).join("")}
          </div>
        </div>
      </section>
      `
          : ""
      }

      <!-- Mobile Sticky Action Dock (Screen 3 of Mobile Redesign) -->
      <div class="pdp-mobile-dock" id="pdpMobileDock" role="region" aria-label="Quick product actions">
        <a href="dealers/dealers.html" class="btn btn--ghost pdp-mobile-dock__dealer">Find Dealer</a>
        <button type="button" class="btn pdp-mobile-dock__enquire open-inquiry-btn" data-model="${escapeHTML(currentVariant.model)} - ${escapeHTML(currentVariant.title)}" data-mrp="${hasPrice ? mrp : ''}">
          <span>Enquire / Callback &rarr;</span>
        </button>
      </div>
    `;

    attachPDPListeners();
    setTimeout(() => {
      pdpApp
        .querySelectorAll(".pcard")
        .forEach((c) => c.classList.add("in-view"));
      initReveals();
    }, 10);
  }

  function attachPDPListeners() {
    // Variant click listener
    pdpApp
      .querySelectorAll(".variant-chip, .switch-variant-btn")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const slug = btn.dataset.slug;
          const target = getProductBySlug(slug);
          if (target) {
            currentVariant = target;
            const url = new URL(window.location);
            url.searchParams.set("cat", currentVariant.cat);
            url.searchParams.set("model", currentVariant.slug);
            window.history.pushState(null, "", url);
            renderPDP();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      });

    // Thumbnail gallery switcher
    const thumbs = pdpApp.querySelectorAll("#pdpThumbs .pdp__thumb");
    const mainImageWrap = document.getElementById("pdpMainImageWrap");
    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        thumbs.forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
        const imgSrc = thumb.dataset.src;
        if (mainImageWrap) {
          mainImageWrap.style.transition =
            "opacity 0.2s ease, transform 0.2s ease";
          mainImageWrap.style.opacity = "0.35";
          mainImageWrap.style.transform = "scale(0.97)";
          setTimeout(() => {
            if (imgSrc) {
              mainImageWrap.innerHTML = `<img class="pframe pdp__image" src="${imgSrc}" alt="${escapeHTML(currentVariant.model)} ${escapeHTML(currentVariant.title)}" loading="eager" decoding="async">`;
            } else {
              mainImageWrap.innerHTML = renderProductVisual(
                currentVariant,
                "pdp__image",
                false,
              );
            }
            mainImageWrap.style.opacity = "1";
            mainImageWrap.style.transform = "none";
          }, 140);
        }
      });
    });

    // Print Spec Sheet / PDF Trigger
    document
      .getElementById("printSpecSheetBtn")
      ?.addEventListener("click", () => {
        window.print();
      });

  }

  window.addEventListener("scroll", () => {
    const links = [...pdpApp.querySelectorAll(".pdp-nav-link")];
    const active = links.filter((link) => {
      const target = document.getElementById(link.hash.slice(1));
      return target && target.getBoundingClientRect().top <= 120;
    }).at(-1) || links[0];
    links.forEach((link) => link.classList.toggle("active", link === active));
  }, { passive: true });

  window.addEventListener("popstate", () => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("cat");
    const target = getProductBySlug(params.get("model") || params.get("id") || "", cat);
    if (!target || (cat && target.cat !== cat)) {
      window.location.reload();
      return;
    }
    currentVariant = target;
    renderPDP();
  });

  renderPDP();
}

if (document.readyState !== "loading") {
  initProductDetailPage();
} else {
  document.addEventListener("DOMContentLoaded", initProductDetailPage);
}
document.addEventListener("maurice:ready", initProductDetailPage);
