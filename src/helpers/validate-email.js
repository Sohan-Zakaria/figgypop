// Lightweight email shape check for form UX.
// The server remains the source of truth.
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
