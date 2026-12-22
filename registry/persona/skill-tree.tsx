"use client";
import { useState } from "react";
import "./persona.css";
export interface SkillTreeProps {
  skills?: string[];
  onUnlock?: (index: number) => void;
}
export function SkillTree({
  skills = ["Focus", "Dash", "Guard", "Rush", "Feint", "Ward", "Parry"],
  onUnlock,
}: SkillTreeProps) {
  const [open, set] = useState<number[]>([]);
  return (
    <div className="p-cut p-cut--skill-tree">
      <div style={{ width: "100%", height: 200, position: "relative" }}>
        <svg
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {skills.slice(1, 7).map((_, j) => (
            <line
              key={j}
              x1={j < 2 ? "50%" : j < 4 ? "25%" : "75%"}
              y1={j < 2 ? "10%" : "50%"}
              x2={(j < 2 ? 25 + j * 50 : 12.5 + (j - 2) * 25) + "%"}
              y2={j < 2 ? "50%" : "90%"}
              stroke={open.includes(j + 1) ? "var(--m)" : "white"}
              strokeWidth="3"
            />
          ))}
        </svg>
        {skills.slice(0, 7).map((s, j) => (
          <button
            type="button"
            key={j}
            style={{
              position: "absolute",
              fontSize: 16,
              padding: 5,
              left: [50, 25, 75, 12.5, 37.5, 62.5, 87.5][j] + "%",
              top: (j === 0 ? 10 : j < 3 ? 50 : 90) + "%",
              translate: "-50% -50%",
            }}
            data-sound="unlock"
            aria-pressed={open.includes(j)}
            disabled={j > 0 && !open.includes(Math.floor((j - 1) / 2))}
            onClick={() => {
              if (!open.includes(j)) {
                set([...open, j]);
                onUnlock?.(j);
              }
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => set([])}>
        Reset
      </button>
    </div>
  );
}
