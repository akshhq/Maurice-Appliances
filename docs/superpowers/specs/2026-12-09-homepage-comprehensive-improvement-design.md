# Homepage comprehensive improvement design

## Intent

Make the Maurice homepage easier for household buyers to understand and use, while retaining dealer recruitment and product support as clear secondary paths. Preserve the present brand palette, product data, imagery, routes, and vanilla HTML/CSS/JavaScript architecture.

## Goals

- Make "Explore products" and "Find a dealer near you" the consumer-first hero decisions.
- Improve homepage accessibility, motion control, mobile reachability, form feedback, contrast, and behaviour without JavaScript.
- Make product discovery progressively disclosed, recoverable after refresh, and understandable at a glance.
- Remove or reduce visual elements that create attention without helping a decision.
- Retain the dealer callback form and support hub as distinct, useful conversions.

## Non-goals

- Do not introduce a framework, build process, or dependency.
- Do not alter product data, routes, API contracts, or factual business claims without source support.
- Do not replace the Maurice red/ember/ink visual identity or existing real product imagery.

## Design direction

Three approaches were considered:

1. Minimal defect patching would address form validation and touch targets but leave the mixed consumer/trade hierarchy intact.
2. A full visual rebrand would add risk and discard an already coherent brand system.
3. A consumer-first refinement keeps the visual world, makes the buyer journey explicit, progressively reveals catalogue choices, and hardens all interactive states.

The approved direction is option 3. The homepage will start with broad Maurice-category coverage and consumer discovery. The dealer form remains a dedicated later-page B2B conversion. Support remains a clear end-of-journey reassurance block.

## Interaction and content decisions

- Hero: include a visible product/action label per slide, a 44px pause/play control, keyboard-safe dot controls, and no autoplay under reduced motion. Add one editorial full-range slide composed from existing catalogue imagery to balance product coverage.
- Consumer routes: rename the shopper route to "Find a dealer near you" and promote it as the secondary hero action; retain dealer recruitment in the B2B section and a lower-emphasis navigation action.
- Product Finder: render a no-JavaScript category-link baseline; JavaScript upgrades it to a focused finder. Show four high-intent categories first, offer an "All categories" disclosure, and retain category/spec state in the query string.
- Form: validate name, city, and ten-digit Indian mobile numbers inline; preserve values and connect messages with `aria-describedby` and `aria-live`.
- Resilience and motion: content stays visible before JavaScript runs; reveal styling activates only after an explicit JS-ready marker. Replace the decorative moving category ticker with an accessible, static linked category rail.
- Mobile refinement: give the menu and carousel controls 44px target areas, trim initial mobile taxonomy to four categories plus an all-products link, and allow product names to use two lines.
- Copy and trust: rename the category block to "Shop by category & featured models"; clarify credibility labels without introducing unsupported claims.

## Verification

- Add Node built-in test coverage for the validation module and source contracts for accessibility-critical markup/controls.
- Run the test file red before each production change, then green after implementation.
- Run Impeccable detector and capture desktop and phone screenshots after implementation.
- Verify form behaviour, finder state restoration, motion preferences, and mobile control geometry in the rendered homepage.
