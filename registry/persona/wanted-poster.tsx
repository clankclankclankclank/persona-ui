"use client";
import { useState } from "react";
import "./persona.css";
import { Magpie } from "./magpie";
export interface WantedPosterProps {
  name?: string;
  portrait?: string;
  reward?: string;
}
export function WantedPoster({
  name = "THE MAGPIE",
  portrait,
  reward = "¥ 500,000",
}: WantedPosterProps) {
  const [i, set] = useState(0);
  return (
    <div className="p-cut p-cut--wanted-poster">
      <button
        type="button"
        data-sound="impact"
        aria-pressed={!!i}
        onClick={() => set(1 - i)}
        style={{
          padding: 16,
          background: "var(--p)",
          color: "var(--i)",
          clipPath: "polygon(0 0,100% 2%,98% 100%,61% 95%,42% 100%,0 96%)",
        }}
      >
        ★ W A N T E D ★
        <span
          key={i}
          data-pop
          style={{
            display: "block",
            margin: "10px 0",
            background: "var(--i)",
            color: "white",
            fontSize: 70,
          }}
        >
          {i ? (
            portrait ? (
              <img src={portrait} width="160" alt={name} />
            ) : (
              <Magpie width="150" style={{ color: "var(--persona-deep)" }} />
            )
          ) : (
            "?"
          )}
        </span>
        {i ? name : "REVEAL"}
        <br />
        {reward}
      </button>
    </div>
  );
}
