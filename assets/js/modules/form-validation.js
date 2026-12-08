const normaliseIndianMobile = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "");
  return digits.startsWith("91") && digits.length === 12
    ? digits.slice(2)
    : digits;
};

export function validateExpressDealerFields({ name = "", city = "", phone = "" } = {}) {
  const errors = {};

  if (!String(name).trim()) {
    errors.name = "Enter your name or business name.";
  }

  if (!String(city).trim()) {
    errors.city = "Enter your city and state.";
  }

  if (!/^[6-9]\d{9}$/.test(normaliseIndianMobile(phone))) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
