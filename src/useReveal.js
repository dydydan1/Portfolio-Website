import { useEffect } from "react";

// Fades in [data-reveal] elements as they scroll into view. Pass a key that changes
// when new elements appear (like a filter), so they are picked up too.
export default function useReveal(key) {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!items.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [key]);
}
