// Smooth-scroll to an element, respecting reduced-motion settings.
export function scrollToElement(element) {
  if (!element) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
}
