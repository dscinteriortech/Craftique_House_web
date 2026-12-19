"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * The site's whole motion engine, in one small file (no animation library).
 *  - [data-reveal]  fades / slides / unveils elements as they scroll into view
 *  - .words         headline words rise one after another
 *  - [data-count]   numbers count up once
 *  - [data-draw]    line drawings draw themselves
 * Everything else (parallax, hero slideshow, marquee) is pure CSS.
 */
export function Motion() {
  const path = usePathname();

  useEffect(() => {
    (window as unknown as { __m: boolean }).__m = true;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal], .words, [data-count], [data-draw]"),
    );
    if (!targets.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const count = (el: HTMLElement) => {
      const to = Number(el.dataset.count);
      const suffix = el.dataset.suffix ?? "";
      if (reduce || !to) {
        el.textContent = to.toLocaleString("en-IN") + suffix;
        return;
      }
      const t0 = performance.now();
      const dur = 1600;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(to * eased).toLocaleString("en-IN") + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (reduce || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => {
        el.classList.add("in");
        if (el.dataset.count) count(el);
      });
      return;
    }

    const introOn = document.documentElement.classList.contains("intro-on");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          // on the very first paint, wait for the brand intro to lift
          const hold = introOn ? Math.max(0, 1200 - performance.now()) : 0;
          window.setTimeout(() => {
            el.classList.add("in");
            if (el.dataset.count) count(el);
          }, hold);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  return null;
}
