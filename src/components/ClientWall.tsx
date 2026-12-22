import Image from "next/image";
import { CLIENT_LOGOS, photo } from "@/data/work";

/** Two slow rows of client logos, drifting in opposite directions (pure CSS). */
export function ClientWall() {
  const half = Math.ceil(CLIENT_LOGOS.length / 2);
  const rows = [CLIENT_LOGOS.slice(0, half), CLIENT_LOGOS.slice(half)];

  const tile = (c: (typeof CLIENT_LOGOS)[number], key: string) => {
    const p = photo(`logo-${String(c.n).padStart(2, "0")}`);
    const h = 34;
    return (
      <span key={key} className="mx-2 flex h-16 w-32 shrink-0 items-center justify-center rounded-sm bg-white px-4 sm:mx-2.5 sm:h-[4.5rem] sm:w-36">
        <Image
          src={p.src.replace(".jpg", ".png")}
          alt=""
          width={Math.round((p.w / p.h) * h)}
          height={h}
          sizes="140px"
          className="max-h-9 w-auto max-w-full object-contain sm:max-h-10"
        />
      </span>
    );
  };

  return (
    <div>
      <p className="sr-only">
        Brands we have made for include {CLIENT_LOGOS.map((c) => c.name).join(", ")}.
      </p>
      <div aria-hidden="true" className="space-y-4">
        {rows.map((row, r) => (
          <div key={r} className="marquee-wrap overflow-hidden">
            <div className={`marquee marquee-slow ${r === 1 ? "marquee-rev" : ""}`}>
              {row.map((c) => tile(c, `a${c.n}`))}
              {row.map((c) => tile(c, `b${c.n}`))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
