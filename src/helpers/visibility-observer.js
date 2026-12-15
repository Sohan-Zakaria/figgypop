// Run a callback the first time an element enters the viewport.
export function onVisible(element, callback) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        callback(entry.target);
        observer.disconnect();
      }
    }
  }, { threshold: 0.15 });
  observer.observe(element);
  return observer;
}
