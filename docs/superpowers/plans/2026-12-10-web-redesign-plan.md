# Maurice Appliances — Enhanced Desktop & Responsive Web Redesign Plan

> **Visual Reference:** [maurice-web-redesign.pdf](../../maurice-web-redesign.pdf) (6 horizontal 16:9 section mockups)  
> **Scope:** All 20 HTML pages (`index.html`, `products.html`, `category.html`, `product.html`, `company/*`, `dealers/*`, `support/*`, `contact/*`, `legal/*`)  
> **Stack:** Static HTML5, Vanilla CSS (Design Tokens v2), ES Modules (`assets/js/`), PHP 8+ (`api/submit-form.php`) — zero build step, zero new runtime dependencies.

---

## 1. Design Direction & Quality Standards (`impeccable` + `unslop`)

### Surface Mode Mapping (Intentional Hierarchy)
| Surface | Mode | Design Priority |
| :--- | :--- | :--- |
| `index.html`, `dealers/become-dealer.html` | **Persuade** | High-impact architectural imagery, unmistakable CTA hierarchy, proof-backed metrics. |
| `products.html`, `category.html`, `product.html`, `dealers/dealers.html`, `support/service.html`, `support/warranty.html`, `support/downloads.html` | **Operate** | Fast scanability, `tabular-nums` alignment, keyboard/URL-synced filters, zero-friction form & search flows. |
| `company/*`, `support/faq.html`, `legal/*`, `contact/contact.html` | **Read** | Editorial measure (`max-width: 65ch`), `1.65` line-height, clean `h1 -> h2 -> h3` outline, alternating visual rhythm. |

### Locked Design System & Unslop Rules
- **Palette Discipline:** Warm Paper `#F8F9FA` (`--paper`), Pure Surface `#FFFFFF` (`--surface`), Deep Charcoal Ink `#131416` (`--ink`), Graphite `#2E3036`, Hairline `#ECEEF1`, Maurice Red `#D91D25` (`--red`) for primary actions, Ember `#FF6A3D` (`--ember`) sparingly for warmth/highlights. Zero purple/blue AI gradients, zero neon glows.
- **Typography Fix (Site-Wide):** `assets/css/themes/tokens.css` defines `--font-body: "Manrope"`. Currently **19 of 20 pages load `Inter` instead of `Manrope`**. Standardize **all 20 pages** on `Clash Display` (600, 700) + `Manrope` (400, 500, 600, 700). Enable `font-variant-numeric: tabular-nums` on all prices (MRP), wattages, capacities, and metrics.
- **Spacing & Alignment:** 4px/8px grid (`--s-1`..`--s-11`). Pin card CTAs to the bottom (`display: flex; flex-direction: column` + `margin-top: auto`) so multi-column cards align horizontally.
- **Quiet Chrome, One Bright Element:** Keep navigation, borders (`1px solid var(--line)`), and secondary pills quiet; reserve `#D91D25` for the primary CTA or active state.

---

## 2. Homepage 6-Section Functional Blueprint (`index.html`)

### Section 1: Architectural Hero (Replacing Baked-In Banner JPEGs)
- **Problem:** Current `#heroBannerSlider` uses 1464×600 JPEGs with text baked into the image, pushing `<h1>` (*"Making every home better tomorrow."*) below the fold in `#heroIntro`.
- **Upgrade:**
  - Full-bleed architectural home/kitchen scene (`min-height: min(86dvh, 760px)`) with a subtle bottom-left scrim.
  - Live HTML `<h1>` (*"Making every home better tomorrow."*), concise subcopy, primary `#D91D25` CTA (`Explore Products →`), and secondary ghost CTA (`Find a dealer near you`).
  - Bottom 4-metric credentials bar (`132+ Products`, `11 Categories`, `BIS / ISI Certified`, `10+ Years`) using `tabular-nums`.
  - Keep `#heroBannerSlider` optional/secondary or convert slides into live-text + cutout product spotlights with explicit `width`/`height` and `prefers-reduced-motion` respect.

### Section 2: Category Discovery Bento Grid
- **Upgrade:** 4-quadrant gapless/hairline bento (`Winter Comfort`, `Kitchen & Cooking`, `Air & Garment Care`, `Everyday Essentials`).
- **Functional:** Add explicit `width` and `height` + `loading="lazy"` + `decoding="async"` on all 20+ bento `<img>` tags to eliminate Cumulative Layout Shift (CLS). Sync featured model prices dynamically from `assets/js/data/products.js`.

### Section 3: Interactive 3-Step Product Finder (`product-finder.js` + `finder-state.js`)
- **Upgrade:** Elevated `#FFFFFF` configurator panel with 4 high-intent categories (`Water Heaters`, `Fans`, `Kitchen Appliances`, `Mixer Grinders`) + `+ Explore all 11 categories` toggle.
- **Functional Additions:**
  - Maintain shareable URL query state (`?cat=...&spec=...`) via `finder-state.js`.
  - Add **"Add to Compare"** toggle directly on finder result cards, wired to `compare-drawer.js`.
  - Preserve static no-JS fallback links (`#productFinderFallback`).

### Section 4: Manufacturing & Quality Credibility (Dark Contrast Section)
- **Upgrade:** Deep Charcoal Ink (`#131416`) asymmetric section showcasing Kullu (Himachal Pradesh) & Bawana (Delhi NCR) manufacturing and testing labs.
- **Functional:** Link directly to `company/manufacturing.html` and `support/downloads.html` (BIS/ISI & ISO certificate previews).

### Section 5: Dealer & B2B Partnership (`validateExpressDealerFields`)
- **Upgrade:** Inverted asymmetric split: Indian appliance showroom visual + regional coverage summary (`DEALER_NETWORK` states) on the left; elevated *Request a dealer callback* 2-column form on the right.
- **Functional:** Real-time inline validation via `assets/js/modules/form-validation.js` (10-digit Indian mobile enforcement, zero `window.alert()`), submitting to `api/submit-form.php` with accessible `role="status"` feedback.

### Section 6: Support Hub Strip & Minimalist Footer
- **Upgrade:** 3-column support strip (*After-Sales Service Hub*, *Warranty Registration*, *Catalogues & Downloads* showing web-optimized PDF sizes) above the dark `#131416` footer.

---

## 3. All 19 Subpages — Functional & Structural Upgrades

### A. Catalogue & Product Discovery (`products.html`, `category.html`, `product.html`)
1. **SEO & Metadata:** Add `<link rel="canonical">` and full `og:*` tags (`og:title`, `og:description`, `og:image`, `og:url`) to all 3 pages.
2. **Global Search (`global-search.js`):** Add visible `Search (⌘K)` trigger in the header so desktop users can jump straight to any of the 132+ models or categories.
3. **Side-by-Side Comparison (`compare-drawer.js`):** Allow comparing up to 3 models with a **"Highlight differences"** toggle in the comparison modal (wattage, tank type, BEE rating, warranty, MRP).
4. **Category Consolidation:** Either redirect `category.html?cat=X` cleanly to `products.html?cat=X` or dynamically update `category.html`'s `<h1>`, `<title>`, and `<meta description>` instead of leaving generic *"Category Overview"*. Unhide or clean up the `is-hidden` `coolers-ac` chip in `products.html`.
5. **Product Detail (`product.html`):** Inject dynamic `Product` JSON-LD schema from `core/seo.js`, render spec tables with `tabular-nums`, and wire `inquiry-modal.js` with pre-filled model name & SKU.

### B. Dealer Network (`dealers/dealers.html`, `dealers/become-dealer.html`)
- **Critical Functional Fix:** `dealers/dealers.html` currently tells users *"Online stock and location lookup is not available"*, even though `assets/js/data/dealers.js` (`DEALER_NETWORK`) and `assets/js/modules/dealer-locator.js` already exist in the repository!
- **Upgrade:** Wire `dealer-locator.js` into `dealers/dealers.html` to provide interactive **State / District / Pincode** filtering, category tags, one-click `tel:` / `mailto:` actions, and factory outlet badges, while keeping `+91 98165-91699` prominent as a direct fallback.

### C. Support & Downloads (`support/downloads.html`, `support/service.html`, `support/warranty.html`, `support/faq.html`)
- **`downloads.html` Accessibility & Payload Fix:**
  - Remove `tabindex="0" role="button"` from `.drow` containers that wrap nested `<button>` and `<a>` elements (eliminates nested interactive control violations).
  - Rename `media/COMPANY PROFILE.pdf` (24.3 MB) and `media/Sample Certificate.jpeg` to remove `%20` spaces; compress web PDFs (`Catalogue.pdf` 16.4 MB → target `< 4 MB` web edition) and label file sizes accurately.
  - Keep `doc-viewer.js` modal focus-trapped with `Escape` close.
- **`faq.html`:** Add searchable/filterable FAQ input above `#faqAccordion` and keep `FAQPage` JSON-LD synced.

### D. Company & Legal (`company/*.html`, `contact/contact.html`, `legal/*.html`)
- **Font & OG Parity:** Switch `Inter` → `Manrope` and add `og:*` tags on all 10 pages.
- **Heading Hierarchy:** Fix skipped `<h2>` in `company/media.html`, `company/values.html`, and `company/vision.html`.
- **Visual Depth:** Add authentic manufacturing, testing, and milestone photography to `about.html`, `manufacturing.html`, and `journey.html` so subpages break out of single-image text/card layouts.

---

## 4. Verification Gate (`verification-before-completion`)

Before marking implementation complete, run and pass all checks with fresh output:
1. `node --test tests/homepage-improvements.test.mjs` (all unit & source-contract tests pass)
2. `node scripts/sync-navigation.mjs --check` (shared desktop/mobile nav verified across all 20 pages)
3. `node scripts/generate-seo.mjs --check` (sitemap & crawlable links verified)
4. `node scripts/audit-repository.mjs` (0 unclassified or missing tracked files)
5. `git diff --check` (no whitespace/conflict markers)
6. **Automated HTML Audit:** Verify `Manrope` font, `og:*` tags, `canonical` links, `h1 -> h2 -> h3` order, `width`/`height` on `<img>`, and zero nested interactive elements across all 20 `.html` files.
7. **Browser Check (1440px, 1024px, No-JS):** Verify zero console errors, zero CLS jumps on hero/bento, working `Cmd+K` search, working `DEALER_NETWORK` filter, and working 3-model comparison drawer.
