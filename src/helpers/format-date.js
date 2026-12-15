// Format a date for display, e.g. "16 Dec 2026".
export function formatDate(date, locale = "en-GB") {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
