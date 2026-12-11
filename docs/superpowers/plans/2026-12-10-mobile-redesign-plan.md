# Maurice Appliances — Enhanced Mobile & Touch UX Redesign Plan

> **Visual Reference:** [maurice-mobile-redesign.pdf](../../maurice-mobile-redesign.pdf) (4 iOS-native flow screens)  
> **Scope:** Mobile & tablet viewports (`360px`–`768px`) across all 20 pages, touch interactions, mobile navigation, and low-bandwidth performance  
> **Stack:** Responsive CSS (`@media (max-width: 768px)` / `480px`), ES Modules, `manifest.json` + optional `service-worker.js`

---

## 1. Mobile Ergonomics & Native-Feel Standards (`imagegen-frontend-mobile` + `impeccable`)

- **Viewport & Safe Areas:** Use `min-height: 100dvh` instead of `100vh` (prevents iOS Safari address-bar jump). Pad sticky bottom bars and drawers with `env(safe-area-inset-bottom)`.
- **Touch Targets & Feedback:** Every interactive control (menu burger, category chip, carousel arrow/dot, filter button, form input, close `×`) must be **at least 44×44px**. Add `touch-action: manipulation` (removes 300ms tap delay) and subtle `:active { transform: scale(0.98) }`.
- **Readability Floor:** Minimum `16px` (`1rem`) on form inputs (prevents iOS Safari auto-zoom on focus) and `>= 14px` on body/spec labels.
- **Reduced Motion & Battery:** Disable canvas/autoplay animations under `@media (prefers-reduced-motion: reduce)` and pause off-screen carousels.
- **Font & Contrast Parity:** Load `Manrope` + `Clash Display` on all 20 pages; maintain `>= 4.5:1` text contrast on light paper (`#F8F9FA`) and dark ink (`#131416`) cards.

---

## 2. Four-Screen Core Mobile Journey (Functional Blueprint)

### Screen 1: Home & Hero Discovery (`index.html` at `<= 768px`)
- **Problem:** Current 1464×600 (`2.44:1`) hero banners shrink to ~154px tall on a 375px phone, making baked-in JPEG text unreadable.
- **Upgrade:**
  - **Art-Directed Mobile Hero:** Use `<picture>` or responsive hero framing (`aspect-ratio: 4 / 5` on mobile) with a clean bottom dark gradient scrim and live HTML `<h1>` (*"Making every home better tomorrow."*) + `#D91D25` `"Explore Products →"` pill CTA.
  - **Horizontal Snap Category Rail:** `.category-rail` with `overflow-x: auto; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch` and subtle right-edge scroll fade.
  - **Mobile Bottom Quick-Nav Bar (Optional App-Shell Mode `<= 640px`):** Fixed 4-tab bar (`Home`, `Catalogue`, `Dealers`, `Support`) with `48px` height + `env(safe-area-inset-bottom)`, keeping primary navigation in the thumb zone while preserving the top `maurice®` bar + Search trigger.

### Screen 2: Category & Faceted Filter Browse (`products.html`, `category.html`)
- **Upgrade:**
  - **2-Column Product Grid:** `grid-template-columns: repeat(2, minmax(0, 1fr))` with `12px` gap on `360px–480px` phones, showing crisp studio cutouts, 2-line clamped model titles, `tabular-nums` wattage/capacity chip, and bold MRP.
  - **Bottom-Sheet Filter Drawer:** Convert `#filters` on mobile into a slide-up sheet (`border-radius: 20px 20px 0 0`, backdrop blur, `Apply Filters (N)` sticky footer button + `Clear All`) so users don't scroll past 20 checkboxes before seeing products.
  - **Floating Compare Pill:** When 1–3 models are selected for comparison (`compare-drawer.js`), show a compact bottom pill (`Compare (2) →`) above the safe area without blocking product cards.

### Screen 3: Product Detail & Sticky Enquiry Bar (`product.html`)
- **Upgrade:**
  - **Swipeable Product Stage:** Full-width studio stage (`aspect-ratio: 4 / 3`, `#F3F4F6` radial backdrop) with touch swipe and crisp pagination dots.
  - **Scannable 2×2 Key Specs Grid:** Immediately below title & MRP, surface the 4 most-decisive specs (*Capacity*, *Power / Wattage*, *Tank / Material*, *Warranty*) in a flat 2×2 grid with `tabular-nums`, followed by collapsible full specifications.
  - **Sticky Bottom Action Bar:** Docked cleanly above `env(safe-area-inset-bottom)` with two thumb-zone actions:
    1. Ghost outline: `Find Dealer` (links to `dealers/dealers.html` or opens nearest dealer sheet)
    2. Solid `#D91D25` primary: `Enquire / Callback →` (opens `inquiry-modal.js` with model pre-filled)

### Screen 4: Dealer Finder, Support & Low-Bandwidth Downloads (`dealers/*`, `support/*`, `contact/*`)
- **Interactive Mobile Dealer Locator (`dealers/dealers.html`):**
  - Wire `dealer-locator.js` + `DEALER_NETWORK` so mobile users can filter by **State / District / Pincode** and tap **Call** (`tel:`) or **Directions** directly on each dealer card.
- **Mobile-Friendly Forms (`become-dealer.html`, `service.html`, `warranty.html`, `contact.html`):**
  - Use `inputmode="tel"` + `autocomplete="tel"` for phone fields, `inputmode="numeric"` for pincodes, `font-size: 16px` to prevent iOS zoom, and inline field errors right below each input.
- **Low-Bandwidth Downloads (`support/downloads.html`):**
  - Compress `COMPANY PROFILE.pdf` (currently 24.3 MB) and `Catalogue.pdf` (currently 16.4 MB) to `< 4 MB` web-optimized editions so mobile users on 4G/5G can preview without burning data.
  - Fix nested `role="button"` on `.drow` and stack `.drow__actions` into full-width tap targets on `< 480px`.

---

## 3. PWA, Media & Performance Budget

- **Images:** Add explicit `width` and `height`, `loading="lazy"`, and `decoding="async"` on all below-the-fold images; keep hero LCP image `loading="eager" fetchpriority="high"`.
- **PWA Consistency:** Link `manifest.json` in all 20 pages (currently only on `index.html`) and decide whether to register `service-worker.js` for offline catalogue/spec caching or remove the unused file.
- **Mobile CSS Hygiene:** Eliminate horizontal overflow (`overflow-x: clip`) across all 20 pages at `360px` and `390px` widths.

---

## 4. Verification Gate (`verification-before-completion`)

Before marking mobile implementation complete, verify with concrete evidence:
1. **Viewport & Overflow Audit (`360px`, `375px`, `390px`, `768px`):** Confirm `document.documentElement.scrollWidth <= window.innerWidth` on all 20 pages.
2. **Touch Target Audit:** Confirm all buttons, chips, nav links, and form controls measure `>= 44×44px` on mobile.
3. **iOS Input Zoom Check:** Confirm all `<input>`, `<select>`, `<textarea>` have computed `font-size >= 16px` on mobile.
4. **Interactive Flow Test:** Test mobile drawer, bottom-sheet filters, 2-model comparison, sticky `product.html` enquiry bar, and `DEALER_NETWORK` pincode/state filter.
5. **Repo Checks:** Re-run `node --test tests/homepage-improvements.test.mjs`, `sync-navigation.mjs --check`, `generate-seo.mjs --check`, and `audit-repository.mjs`.
