"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export interface Step {
  n: string;
  title: string;
  body: string;
  image: string;
}

/**
 * "How a piece is made" — on desktop the picture stays pinned and changes as
 * each step scrolls past; on phones every step simply carries its own picture.
 */
export function ScrollStory({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
      {/* pinned picture (desktop only) */}
      <div className="relative hidden lg:block">
        <div className="sticky top-[calc(var(--header-h)+2rem)] aspect-[4/5] max-h-[78vh] overflow-hidden bg-brand-soft">
          {steps.map((s, i) => (
            <Image
              key={s.n}
              src={s.image}
              alt=""
              fill
              sizes="45vw"
              className={`object-cover transition-all duration-[1100ms] ease-out ${
                i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-transparent to-transparent" />
          <p className="font-display absolute bottom-6 left-7 text-[7rem] leading-none text-gold">
            {steps[active].n}
          </p>
        </div>
      </div>

      <div>
        {steps.map((s, i) => (
          <div
            key={s.n}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            className="border-t border-white/15 py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center lg:py-0"
          >
            <div className="relative mb-7 aspect-[4/3] overflow-hidden bg-brand-soft lg:hidden">
              <Image src={s.image} alt="" fill sizes="100vw" className="object-cover" />
            </div>
            <p className="font-display text-5xl text-gold lg:hidden">{s.n}</p>
            <h3
              className={`font-display t-2 mt-3 transition-opacity duration-700 lg:mt-0 ${
                i === active ? "lg:opacity-100" : "lg:opacity-30"
              }`}
            >
              {s.title}
            </h3>
            <p
              className={`mt-5 max-w-md text-base leading-relaxed text-ivory/70 transition-opacity duration-700 ${
                i === active ? "lg:opacity-100" : "lg:opacity-30"
              }`}
            >
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
