import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

let validateExpressDealerFields;
let getHeroPlaybackState;
let getFinderVisibleCategories;
let buildFinderSearch;
let getFinderInitiallyExpanded;
const homepageHtml = await readFile(new URL("../index.html", import.meta.url), "utf8");
const homeControllerSource = await readFile(
  new URL("../assets/js/pages/home.js", import.meta.url),
  "utf8",
);
const appEntrySource = await readFile(
  new URL("../assets/js/app.js", import.meta.url),
  "utf8",
);
const finderSource = await readFile(
  new URL("../assets/js/modules/product-finder.js", import.meta.url),
  "utf8",
);
try {
  ({ validateExpressDealerFields } = await import(
    "../assets/js/modules/form-validation.js"
  ));
} catch {
  validateExpressDealerFields = undefined;
}

try {
  ({ getHeroPlaybackState } = await import(
    "../assets/js/modules/hero-playback.js"
  ));
} catch {
  getHeroPlaybackState = undefined;
}

try {
  ({ getFinderVisibleCategories, buildFinderSearch, getFinderInitiallyExpanded } = await import(
    "../assets/js/modules/finder-state.js"
  ));
} catch {
  getFinderVisibleCategories = undefined;
  buildFinderSearch = undefined;
  getFinderInitiallyExpanded = undefined;
}

test("accepts a complete express-dealer request with an Indian mobile number", () => {
  assert.equal(
    typeof validateExpressDealerFields,
    "function",
    "the homepage needs a reusable express-dealer validator",
  );

  assert.deepEqual(
    validateExpressDealerFields({
      name: "Aditi Sharma",
      city: "Shimla",
      phone: "+91 98765 43210",
    }),
    { valid: true, errors: {} },
  );
});

test("rejects malformed express-dealer phone numbers without discarding valid fields", () => {
  assert.equal(
    typeof validateExpressDealerFields,
    "function",
    "the homepage needs a reusable express-dealer validator",
  );

  assert.deepEqual(
    validateExpressDealerFields({
      name: "Aditi Sharma",
      city: "Shimla",
      phone: "callback please",
    }),
    {
      valid: false,
      errors: { phone: "Enter a valid 10-digit Indian mobile number." },
    },
  );
});

test("rejects text-bearing phone entries even when they contain ten mobile digits", () => {
  assert.deepEqual(
    validateExpressDealerFields({
      name: "Aditi Sharma",
      city: "Shimla",
      phone: "callback 98765 43210",
    }),
    {
      valid: false,
      errors: { phone: "Enter a valid 10-digit Indian mobile number." },
    },
  );
});

test("identifies each required express-dealer field independently", () => {
  assert.equal(
    typeof validateExpressDealerFields,
    "function",
    "the homepage needs a reusable express-dealer validator",
  );

  assert.deepEqual(
    validateExpressDealerFields({ name: "", city: "", phone: "" }),
    {
      valid: false,
      errors: {
        name: "Enter your name or business name.",
        city: "Enter your city and state.",
        phone: "Enter a valid 10-digit Indian mobile number.",
      },
    },
  );
});

test("keeps the homepage carousel still when reduced motion is requested", () => {
  assert.equal(
    typeof getHeroPlaybackState,
    "function",
    "the homepage needs a reusable carousel playback policy",
  );

  assert.deepEqual(
    getHeroPlaybackState({ reducedMotion: true, userPaused: false, visible: true }),
    { canAutoplay: false, isPaused: true, label: "Play carousel" },
  );
});

test("uses an explicit user pause state before scheduling carousel autoplay", () => {
  assert.equal(
    typeof getHeroPlaybackState,
    "function",
    "the homepage needs a reusable carousel playback policy",
  );

  assert.deepEqual(
    getHeroPlaybackState({ reducedMotion: false, userPaused: true, visible: true }),
    { canAutoplay: false, isPaused: true, label: "Play carousel" },
  );
  assert.deepEqual(
    getHeroPlaybackState({ reducedMotion: false, userPaused: false, visible: true }),
    { canAutoplay: true, isPaused: false, label: "Pause carousel" },
  );
});

test("shows four high-intent categories before expanding the full finder taxonomy", () => {
  assert.equal(
    typeof getFinderVisibleCategories,
    "function",
    "the product finder needs a progressive-disclosure category policy",
  );

  const categories = [
    { id: "water-heaters" },
    { id: "room-heaters" },
    { id: "fans" },
    { id: "mixer-grinders" },
    { id: "kitchen-appliances" },
    { id: "gas-stoves" },
  ];

  assert.deepEqual(
    getFinderVisibleCategories(categories, false).map(({ id }) => id),
    ["water-heaters", "fans", "kitchen-appliances", "mixer-grinders"],
  );
  assert.equal(getFinderVisibleCategories(categories, true).length, 6);
});

test("preserves a finder choice in a shareable homepage query string", () => {
  assert.equal(
    typeof buildFinderSearch,
    "function",
    "the product finder needs URL-state serialization",
  );

  assert.equal(
    buildFinderSearch("?source=hero", {
      categoryId: "water-heaters",
      spec: "15 Ltr",
    }),
    "?source=hero&finderCat=water-heaters&finderSpec=15+Ltr",
  );
});

test("reveals a requested non-priority finder category instead of hiding its restored state", () => {
  assert.equal(
    typeof getFinderInitiallyExpanded,
    "function",
    "the finder needs an initial-visibility policy for restored category links",
  );

  const categories = [
    { id: "water-heaters" },
    { id: "fans" },
    { id: "kitchen-appliances" },
    { id: "mixer-grinders" },
    { id: "room-heaters" },
  ];

  assert.equal(getFinderInitiallyExpanded(categories, "water-heaters"), false);
  assert.equal(getFinderInitiallyExpanded(categories, "room-heaters"), true);
});

test("keeps changed homepage modules and international phone input cache-safe", () => {
  const appVersion = homepageHtml.match(/src="assets\/js\/app\.js\?v=(\d+)\.(\d+)"/);
  assert.ok(appVersion, "shared application script has a cache version");
  const [, major, minor] = appVersion.map(Number);
  assert.ok(major > 3 || (major === 3 && minor >= 3), "bootstrap includes the cache-safe module update");
  assert.match(homepageHtml, /src="assets\/js\/pages\/home\.js\?v=3\.6"/);
  assert.match(homeControllerSource, /product-finder\.js\?v=3\.3/);
  assert.match(homeControllerSource, /core\/scroll\.js\?v=3\.1/);
  assert.match(homeControllerSource, /form-validation\.js\?v=1\.1/);
  assert.match(appEntrySource, /core\/scroll\.js\?v=3\.1/);

  const phoneField = homepageHtml.match(/<input\s+type="tel"[\s\S]*?\/>/)?.[0] || "";
  assert.match(phoneField, /maxlength="15"/);
  assert.match(phoneField, /pattern="[^"]*\\\+91[^"]*"/);
});

test("does not rebuild the selected finder specification merely to reveal more categories", () => {
  assert.doesNotMatch(
    finderSource,
    /allCategoriesVisible = true;\s*renderCategoryButtons\(\);\s*updateCategory\(\);/,
  );
});

test("filters product page capacity/variant selector to the current model family only", async () => {
  const { getModelVariants } = await import("../assets/js/core/catalog-utils.js");
  const { PRODUCTS_BY_CAT } = await import("../assets/js/data/products.js");
  const waterHeaters = PRODUCTS_BY_CAT["water-heaters"];
  const optra15 = waterHeaters.find((p) => p.model === "OPTRA 15L");
  assert.ok(optra15, "OPTRA 15L exists in water-heaters");

  const variants = getModelVariants(optra15, waterHeaters).map((p) => p.model);
  assert.deepEqual(variants, [
    "OPTRA 6L",
    "OPTRA 10L",
    "OPTRA 15L",
    "OPTRA 25L",
    "OPTRA 35L",
    "OPTRA 50L",
  ]);
});
