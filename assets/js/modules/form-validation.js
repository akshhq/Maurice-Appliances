const normaliseIndianMobile = (phone) => String(phone || "")
  .trim()
  .replace(/^\+91/, "")
  .replace(/[ -]/g, "");

const hasSupportedPhoneFormat = (phone) =>
  /^(?:\+91[ -]?)?[6-9](?:[ -]?\d){9}$/.test(String(phone || "").trim());

export function validateExpressDealerFields({ name = "", city = "", phone = "" } = {}) {
  const errors = {};

  if (!String(name).trim()) {
    errors.name = "Enter your name or business name.";
  }

  if (!String(city).trim()) {
    errors.city = "Enter your city and state.";
  }

  if (!hasSupportedPhoneFormat(phone) || !/^[6-9]\d{9}$/.test(normaliseIndianMobile(phone))) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
