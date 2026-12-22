import type { CSSProperties } from "react";

/* Hand-set, not random: the same word always leans the same way. */
const sizes = [1.08, 0.86, 1, 1.16, 0.9, 1.04, 0.84];
const leans = [-3, 4, -1, 2, -5, 3, 0];

/** A word whose letters don't agree on a size. Reads as one word to screen readers. */
export function Jumble({ children, className }: { children: string; className?: string }) {
  return (
    <span className={className}>
      <span className="persona-sr">{children}</span>
      <span aria-hidden="true" className="persona-jumble">
        {Array.from(children, (char, i) => (
          <span key={i} style={{ "--size": sizes[i % 7], "--lean": `${leans[i % 7]}deg`, "--i": i } as CSSProperties}>
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}
