/**
 * The Craftique House mark — an arch/house outline over the wordmark,
 * redrawn from the catalogue cover so it stays crisp at any size.
 */
export function Logo({
  className = "",
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "emerald" | "bone";
}) {
  const color =
    tone === "gold" ? "#C9A227" : tone === "emerald" ? "#0B4A3F" : "#FBF8F1";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 34 34"
        aria-hidden="true"
        className="h-8 w-8 shrink-0"
        fill="none"
        stroke={color}
        strokeWidth="1.3"
      >
        {/* outer arch */}
        <path d="M3 31V15.5L17 3.5l14 12V31" strokeLinejoin="round" />
        {/* inner arch */}
        <path d="M9.5 31V18.5a7.5 7.5 0 0 1 15 0V31" strokeLinejoin="round" />
        <path d="M17 31V22" />
        <path d="M1.5 31h31" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="text-[0.5rem] tracking-[0.34em] uppercase"
          style={{ color }}
        >
          The
        </span>
        <span
          className="font-display text-[0.95rem] tracking-[0.12em] uppercase"
          style={{ color }}
        >
          Craftique
        </span>
        <span
          className="font-display text-[0.95rem] tracking-[0.12em] uppercase -mt-0.5"
          style={{ color }}
        >
          House
        </span>
      </span>
    </span>
  );
}
