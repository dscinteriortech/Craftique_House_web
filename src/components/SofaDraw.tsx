/**
 * A line-drawing of a sofa that draws itself when it scrolls into view:
 * frame first, then the cushions, then the width line. Pure SVG + CSS (see
 * the .sofa rules in globals.css) — a couple of KB, no libraries.
 */
const d = (i: number) => ({ pathLength: 1, className: "d", style: { "--i": i } as React.CSSProperties });
const f = (i: number) => ({ className: "f", style: { "--i": i } as React.CSSProperties });

export function SofaDraw({ className = "" }: { className?: string }) {
  return (
    <svg
      data-draw
      viewBox="0 0 520 300"
      role="img"
      aria-label="Line drawing of a three-seat sofa with a width measurement above it"
      className={`sofa ${className}`}
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* soft cushion tints + floor shadow, fade in after the lines */}
      <g stroke="none">
        <ellipse {...f(8)} cx="260" cy="270" rx="214" ry="8" fill="var(--color-brand)" fillOpacity="0.1" />
        <rect {...f(6)} x="84" y="70" width="108" height="96" rx="18" fill="var(--color-gold)" fillOpacity="0.22" />
        <rect {...f(6)} x="206" y="70" width="108" height="96" rx="18" fill="var(--color-gold)" fillOpacity="0.22" />
        <rect {...f(6)} x="328" y="70" width="108" height="96" rx="18" fill="var(--color-gold)" fillOpacity="0.22" />
        <rect {...f(7)} x="80" y="160" width="116" height="50" rx="12" fill="var(--color-gold)" fillOpacity="0.36" />
        <rect {...f(7)} x="202" y="160" width="116" height="50" rx="12" fill="var(--color-gold)" fillOpacity="0.36" />
        <rect {...f(7)} x="324" y="160" width="116" height="50" rx="12" fill="var(--color-gold)" fillOpacity="0.36" />
      </g>

      <g stroke="var(--color-brand)">
        {/* legs */}
        <path {...d(0)} d="M54 238V264M132 238V264M388 238V264M466 238V264" />
        {/* base */}
        <rect {...d(1)} x="24" y="208" width="472" height="30" rx="6" />
        {/* arms */}
        <rect {...d(2)} x="24" y="112" width="50" height="110" rx="22" />
        <rect {...d(2)} x="446" y="112" width="50" height="110" rx="22" />
        {/* back cushions */}
        <rect {...d(3)} x="84" y="70" width="108" height="96" rx="18" />
        <rect {...d(4)} x="206" y="70" width="108" height="96" rx="18" />
        <rect {...d(5)} x="328" y="70" width="108" height="96" rx="18" />
        {/* seat cushions */}
        <rect {...d(5)} x="80" y="160" width="116" height="50" rx="12" />
        <rect {...d(6)} x="202" y="160" width="116" height="50" rx="12" />
        <rect {...d(7)} x="324" y="160" width="116" height="50" rx="12" />
      </g>

      {/* tufting buttons */}
      <g fill="var(--color-gold-ink)" stroke="none">
        <path {...f(8)} d="M138 114l5 5-5 5-5-5zM260 114l5 5-5 5-5-5zM382 114l5 5-5 5-5-5z" />
      </g>

      {/* width line */}
      <g stroke="var(--color-gold-ink)" strokeWidth="1.6">
        <path {...d(9)} d="M24 44H496M24 34V54M496 34V54" />
      </g>
      <text
        {...f(11)}
        x="260"
        y="30"
        textAnchor="middle"
        fill="var(--color-gold-ink)"
        fontSize="16"
        fontStyle="italic"
        style={{ fontFamily: "var(--font-display), serif", letterSpacing: "0.04em", ...f(11).style }}
      >
        made to your width
      </text>
    </svg>
  );
}
