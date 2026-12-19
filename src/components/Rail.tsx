"use client";

import { useEffect, useRef } from "react";

/**
 * Horizontal scroller. Swipes natively on phones (scroll-snap), has arrow
 * buttons on desktop, and a slim progress line. No re-renders while scrolling.
 */
export function Rail({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = track.current;
    const b = bar.current;
    if (!el || !b) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      const w = el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1;
      b.style.width = `${Math.max(w, 0.12) * 100}%`;
      b.style.transform = `translate3d(${p * (1 / Math.max(w, 0.12) - 1) * 100}%,0,0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: "smooth" });
  };

  const btn = `flex h-12 w-12 items-center justify-center border transition-colors ${
    dark
      ? "border-white/25 text-ivory hover:border-gold hover:bg-gold hover:text-brand-deep"
      : "border-ink/20 text-ink hover:border-brand hover:bg-brand hover:text-ivory"
  }`;

  return (
    <div>
      <div ref={track} className="rail -mx-5 px-5 pb-2 sm:-mx-8 sm:px-8">
        {children}
      </div>
      <div className="mt-8 flex items-center gap-6">
        <div className={`relative h-px flex-1 ${dark ? "bg-white/15" : "bg-ink/15"}`}>
          <span ref={bar} className="absolute inset-y-[-1px] left-0 h-[3px] bg-gold" style={{ width: "30%" }} />
        </div>
        <div className="hidden gap-2 sm:flex">
          <button onClick={() => go(-1)} aria-label="Previous" className={btn}>←</button>
          <button onClick={() => go(1)} aria-label="Next" className={btn}>→</button>
        </div>
      </div>
    </div>
  );
}
