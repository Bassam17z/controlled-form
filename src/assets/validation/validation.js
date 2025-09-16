// validation.js

export function validateRequired(value) {
  return value?.trim() ? null : "This field is required";
}

export function validateEmail(value) {
  if (!value) return "Email is required";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value) ? null : "Invalid email address";
}

export function validatePassword(value) {
  if (!value) return "Password is required";
  if (value.length < 6) return "Password must be at least 6 characters";
  return null;
}

export function validatePasswordMatch(password, confirmPassword) {
  return password === confirmPassword ? null : "Passwords don’t match";
}
export function validateCreditCard(cardNumber) {
  if (!cardNumber) return "Credit card is required";
  if (!/^\d{4,}$/.test(cardNumber)) return "Must be at least 4 digits";
  return undefined;
}
