/**
 * The Craftique House logo, traced as a small SVG so it stays sharp at any
 * size and costs almost nothing to load. The original artwork lives in
 * /brand/logo-original.png — if you get a vector (SVG/AI) file from your
 * designer, replace the <Mark /> paths below with it.
 */
export function Mark({
  className = "",
  color = "currentColor",
  draw = false,
}: {
  className?: string;
  color?: string;
  /** Draw the strokes on, one after another (used by the intro). */
  draw?: boolean;
}) {
  const p = (i: number) =>
    draw ? ({ pathLength: 1, className: "mk-d", style: { "--i": i } as React.CSSProperties } as const) : {};
  return (
    <svg
      viewBox="0 0 100 130"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="3.4"
      strokeLinejoin="miter"
      strokeLinecap="butt"
    >
      {/* outer pointed shape */}
      <path
        d="M35.5 127.5 7 100Q2 96 2 90V46Q2 40 7 36L48 3.5Q50.4 1.5 50.4 0Q50.4 1.5 52.8 3.5L93.8 36Q98.4 40 98.4 46V90Q98.4 96 93.8 100L65.3 127.5"
        {...p(0)}
      />
      {/* inner arch */}
      <path
        d="M17 98V54Q17 48 21 44.5L46 26.5Q50.4 23.5 54.8 26.5L79.8 44.5Q83.8 48 83.8 54V98"
        {...p(1)}
      />
      {/* diamond */}
      <path
        d="M50.4 47.2 55.6 52.4 50.4 57.6 45.2 52.4Z"
        fill={color}
        stroke="none"
        className={draw ? "mk-f" : undefined}
      />
      {/* H */}
      <path d="M34.4 69.8V125M66.5 69.8V125M34.4 95.4H66.5" strokeWidth="3.8" {...p(2)} />
    </svg>
  );
}

export function Logo({
  className = "",
  size = "md",
  tone = "gold",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  tone?: "gold" | "ivory";
}) {
  const color = tone === "gold" ? "var(--color-gold)" : "var(--color-ivory)";
  const mark = size === "lg" ? "h-14" : size === "sm" ? "h-8" : "h-10";
  const word = size === "lg" ? "text-[1.35rem]" : size === "sm" ? "text-[0.9rem]" : "text-[1.05rem]";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`} style={{ color }}>
      <Mark className={`${mark} w-auto shrink-0`} />
      <span className="flex flex-col leading-none">
        <span className="flex items-center gap-1.5 text-[0.5rem] tracking-[0.42em] uppercase opacity-90">
          <span className="h-px w-3 bg-current opacity-70" />
          The
          <span className="h-px w-3 bg-current opacity-70" />
        </span>
        <span className={`font-display mt-1 uppercase tracking-[0.1em] ${word}`}>
          <span className="text-[1.2em]">C</span>raftique <span className="text-[1.2em]">H</span>ouse
        </span>
      </span>
    </span>
  );
}
