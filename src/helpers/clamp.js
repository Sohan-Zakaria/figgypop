// Keep a number inside a min/max range.
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
