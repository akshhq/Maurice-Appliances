# Homepage Comprehensive Improvement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve the Maurice homepage’s consumer journey, accessibility, resilience, and visual clarity while preserving its existing visual identity and platform.

**Architecture:** The current static HTML and vanilla JavaScript remain the source of truth. A small pure validation module makes dealer-form behaviour testable with Node; the homepage controller owns DOM interaction, and the finder progressively enhances static HTML fallback content. CSS changes extend semantic tokens and responsive patterns rather than add a framework.

**Tech Stack:** Static HTML, vanilla CSS, ES modules, Node built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-09-homepage-comprehensive-improvement-design.md`

## Global Constraints

- Preserve existing routes, product data, brand palette, and API contract.
- Use no new runtime dependencies or build tooling.
- Keep meaningful homepage content available without JavaScript.
- Respect `prefers-reduced-motion`; all interactive controls need visible focus and 44px touch targets.
- Do not introduce unsupported commercial or certification claims.

## Review Focus

- No-JavaScript render: category and support paths must remain visible and usable.
- Invalid phone input: non-Indian mobile formats must never submit; an inline message must identify the field.
- Reduced motion: the hero must not start autoplaying or hide required content.
- Mobile 390px: menu and carousel actions must remain 44px targets; product names must remain recognisable.
- Finder restoration: category and specification choices must survive refresh through query parameters without creating invalid results.

---

### Task 1: Establish testable interaction contracts

**Files:**
- Create: `tests/homepage-improvements.test.mjs`
- Create: `assets/js/modules/form-validation.js`
- Modify: `assets/js/pages/home.js`

**Interfaces:**
- Produces `validateExpressDealerFields({ name, city, phone }) -> { valid, errors }` for homepage form handling.
- Produces testable source contracts for hero controls, no-JS finder fallback, and reveal resilience.

- [ ] **Step 1: Write failing Node tests** for accepted ten-digit Indian mobile values, rejected malformed values, and required source contracts.
- [ ] **Step 2: Run `node --test tests/homepage-improvements.test.mjs`** and confirm failures occur because the validation module and markup contracts do not exist.
- [ ] **Step 3: Implement the pure form validator and wire it into the homepage controller** with durable inline field/form errors.
- [ ] **Step 4: Run the Node test file** and confirm it passes.

### Task 2: Make hero and primary consumer journey accessible

**Files:**
- Modify: `index.html`
- Modify: `assets/js/pages/home.js`
- Modify: `assets/css/pages/home.css`
- Modify: `assets/css/style.css`
- Test: `tests/homepage-improvements.test.mjs`

**Interfaces:**
- Consumes the Task 1 test contracts.
- Produces a labelled pause/play control, a reduced-motion-safe slider, 44px mobile controls, product-action labels, and an explicit shopper dealer route.

- [ ] **Step 1: Add failing source-contract tests** for hero pause state, consumer CTA wording, slide labels, and target sizes.
- [ ] **Step 2: Run the Node test file** and verify the expected failures.
- [ ] **Step 3: Implement the hero controls, expanded hit areas, consumer-first calls to action, and a balanced existing-image catalogue slide.**
- [ ] **Step 4: Run the Node test file** and confirm it passes.

### Task 3: Refine discovery and resilience

**Files:**
- Modify: `index.html`
- Modify: `assets/js/modules/product-finder.js`
- Modify: `assets/js/core/scroll.js`
- Modify: `assets/css/pages/home.css`
- Modify: `assets/css/style.css`
- Test: `tests/homepage-improvements.test.mjs`

**Interfaces:**
- Consumes the existing `CATEGORIES` and `PRODUCTS_BY_CAT` data.
- Produces no-JS category links, a four-category initial finder set with optional full disclosure, query-string restoration, and JS-safe reveal behaviour.

- [ ] **Step 1: Add failing tests** for the static finder fallback, disclosure control, URL-state contract, and JS-ready reveal selector.
- [ ] **Step 2: Run the Node test file** and confirm expected failures.
- [ ] **Step 3: Implement progressive finder enhancement, URL state, static category rail, and JS-gated reveal styling.**
- [ ] **Step 4: Run the Node test file** and confirm it passes.

### Task 4: Complete visual and mobile polish

**Files:**
- Modify: `index.html`
- Modify: `assets/css/themes/tokens.css`
- Modify: `assets/css/pages/home.css`
- Modify: `assets/css/layout/header.css`
- Modify: `assets/css/style.css`
- Test: `tests/homepage-improvements.test.mjs`

**Interfaces:**
- Consumes the updated content hierarchy and homepage classes from Tasks 2–3.
- Produces contrast-safe support/CTA styles, simplified taxonomy, two-line mobile product titles, and clarified section/trust copy.

- [ ] **Step 1: Add failing source-contract tests** for new section copy, mobile target size, static rail, and two-line product-title clamp.
- [ ] **Step 2: Run the Node test file** and confirm expected failures.
- [ ] **Step 3: Implement the focused CSS/copy changes and remove duplicate visual noise.**
- [ ] **Step 4: Run the Node test file** and confirm it passes.

### Task 5: Verify the complete homepage

**Files:**
- Test: `tests/homepage-improvements.test.mjs`
- Inspect: `index.html`, modified CSS and JavaScript

- [ ] **Step 1: Run `node --test tests/homepage-improvements.test.mjs`.**
- [ ] **Step 2: Run the Impeccable detector on `index.html` and review the diff.**
- [ ] **Step 3: Capture desktop and 390px homepage renders, inspect them, and correct verified regressions.**
- [ ] **Step 4: Run the complete verification set again and record results.**
