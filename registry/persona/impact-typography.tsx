"use client";
import { useState } from "react";
import "./persona.css";
export interface ImpactTypographyProps {
  text?: string;
  delay?: number;
}
export function ImpactTypography({
  text = "TAKE THE STAGE!",
  delay = 75,
}: ImpactTypographyProps) {
  const [i, set] = useState(0);
  return (
    <div className="p-cut p-cut--impact-typography">
      <button
        type="button"
        data-sound="impact"
        onClick={() => set(i + 1)}
        style={{
          fontSize: "clamp(26px,6vw,52px)",
          background: "transparent",
          color: "white",
          boxShadow: "none",
        }}
      >
        {text.split(" ").map((w, j) => (
          <span
            data-pop
            key={i + "-" + j}
            style={{
              display: "inline-block",
              animationDelay: j * delay + "ms",
              rotate: (j % 2 ? 6 : -5) + "deg",
              background: j % 2 ? "var(--m)" : "var(--p)",
              color: j % 2 ? "var(--persona-on-main)" : "var(--i)",
              padding: "3px 8px",
            }}
          >
            {w}{" "}
          </span>
        ))}
      </button>
    </div>
  );
}
