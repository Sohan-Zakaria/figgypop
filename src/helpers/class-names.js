// Join truthy class names into one string.
export function classNames(...parts) {
  return parts.filter(Boolean).join(" ");
}
