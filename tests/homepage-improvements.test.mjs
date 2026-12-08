import assert from "node:assert/strict";
import test from "node:test";

let validateExpressDealerFields;
let getHeroPlaybackState;
let getFinderVisibleCategories;
let buildFinderSearch;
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
  ({ getFinderVisibleCategories, buildFinderSearch } = await import(
    "../assets/js/modules/finder-state.js"
  ));
} catch {
  getFinderVisibleCategories = undefined;
  buildFinderSearch = undefined;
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
