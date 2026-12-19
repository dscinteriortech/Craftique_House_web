"use client";

import { useState } from "react";
import { FABRICS, MATERIALS } from "@/lib/options";

/** Tap a swatch to see its name and character in large type. */
export function MaterialsPicker() {
  const [id, setId] = useState(FABRICS[0].id);
  const f = FABRICS.find((x) => x.id === id) ?? FABRICS[0];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div className="relative mx-auto aspect-square w-full max-w-[28rem]">
        <div
          className="absolute inset-0 rounded-full shadow-[0_30px_80px_-30px_rgb(1_43_57/0.55)] transition-colors duration-700"
          style={{ backgroundColor: f.hex }}
        />
        <div
          className="absolute inset-0 rounded-full opacity-[0.22] mix-blend-multiply"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgb(0 0 0 / .5) 0 1px, transparent 1px 4px), repeating-linear-gradient(-45deg, rgb(0 0 0 / .35) 0 1px, transparent 1px 4px)",
          }}
        />
        <div className="absolute inset-[-14px] rounded-full border border-gold/50" />
      </div>

      <div>
        <p className="eyebrow text-gold-ink">{f.material}</p>
        <p key={f.id} className="font-display t-1 mt-3 text-ink [animation:menu-link_0.6s_var(--ease-out)_both]">
          {f.name}
        </p>
        <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">{f.note}</p>

        <div className="mt-9 flex flex-wrap gap-3" role="radiogroup" aria-label="Choose a fabric">
          {FABRICS.map((x) => (
            <button
              key={x.id}
              role="radio"
              aria-checked={x.id === id}
              aria-label={`${x.name}, ${x.material}`}
              onClick={() => setId(x.id)}
              className={`h-12 w-12 rounded-full transition-all duration-300 ${
                x.id === id
                  ? "scale-110 ring-2 ring-brand ring-offset-[3px] ring-offset-ivory"
                  : "ring-1 ring-ink/15 hover:scale-105"
              }`}
              style={{ backgroundColor: x.hex }}
            />
          ))}
        </div>

        <p className="mt-8 text-sm text-ink-muted">
          {MATERIALS.length} material families · {FABRICS.length} house colourways · almost any commercial fabric on request
        </p>
      </div>
    </div>
  );
}
