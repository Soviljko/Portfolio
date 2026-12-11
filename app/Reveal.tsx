"use client";

import { useEffect } from "react";

// Fades elements marked with data-reveal in as they scroll into view.
// The html.js-reveal class is set by a small script in layout.tsx before the first paint,
// only when the visitor has not asked for reduced motion. Without it, everything is simply visible.
export default function Reveal() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("js-reveal")) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
