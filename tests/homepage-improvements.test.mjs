import assert from "node:assert/strict";
import test from "node:test";

let validateExpressDealerFields;
let getHeroPlaybackState;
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
