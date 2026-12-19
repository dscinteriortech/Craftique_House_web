import type { ElementType } from "react";

/**
 * A headline whose words rise into place when it scrolls into view.
 * Wrap words in *asterisks* to set them in the gold italic accent:
 *   <Words text="Furniture, made *properly.*" />
 */
export function Words({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  let i = 0;
  const parts = text.split(/(\*[^*]+\*)/).filter(Boolean);

  return (
    <Tag
      className={`words font-display ${className}`}
      style={{ "--base": `${delay}ms` } as React.CSSProperties}
    >
      {parts.map((part, p) => {
        const em = part.startsWith("*");
        const words = (em ? part.slice(1, -1) : part).split(/\s+/).filter(Boolean);
        return words.map((w, k) => (
          <span key={`${p}-${k}`}>
            <span className="w">
              <span style={{ "--i": i++ } as React.CSSProperties}>{em ? <em>{w}</em> : w}</span>
            </span>{" "}
          </span>
        ));
      })}
    </Tag>
  );
}
