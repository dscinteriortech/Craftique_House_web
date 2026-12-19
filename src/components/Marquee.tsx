/** Endless horizontal ticker (pure CSS). Items repeat so the loop is seamless. */
export function Marquee({
  items,
  className = "",
  itemClass = "",
  speed = "normal",
  reverse = false,
}: {
  items: React.ReactNode[];
  className?: string;
  itemClass?: string;
  speed?: "normal" | "slow";
  reverse?: boolean;
}) {
  const row = (key: string) =>
    items.map((it, i) => (
      <span key={`${key}${i}`} className={`flex shrink-0 items-center ${itemClass}`}>
        {it}
        <span aria-hidden="true" className="mx-8 inline-block h-2 w-2 rotate-45 bg-gold sm:mx-12" />
      </span>
    ));
  return (
    <div className={`marquee-wrap overflow-hidden ${className}`} aria-hidden="true">
      <div className={`marquee ${speed === "slow" ? "marquee-slow" : ""} ${reverse ? "marquee-rev" : ""}`}>
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
