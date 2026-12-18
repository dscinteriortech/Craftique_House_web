"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades `.reveal` elements in as they enter the viewport.
 * Pure progressive enhancement — without JS the CSS still shows everything.
 */
export function Reveal() {
  const path = usePathname();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!nodes.length) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    nodes.forEach((n) => {
      // Anything already on screen at mount shows immediately.
      if (n.getBoundingClientRect().top < window.innerHeight) n.classList.add("in");
      else io.observe(n);
    });

    return () => io.disconnect();
  }, [path]);

  return null;
}
