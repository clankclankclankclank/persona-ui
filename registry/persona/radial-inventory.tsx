"use client";
import { useState } from "react";
import "./persona.css";
export interface RadialInventoryProps {
  items?: { icon: string; name: string; detail: string }[];
  onSelect?: (index: number) => void;
}
export function RadialInventory({
  items = ["Key", "Blade", "Heart", "Star", "Gem", "Club"].map((name, j) => ({
    name,
    icon: ["⚿", "✦", "♥", "★", "◆", "♣"][j],
    detail: [
      "+1 access",
      "+8 attack",
      "+30 HP",
      "+5 luck",
      "+2 charm",
      "+4 power",
    ][j],
  })),
  onSelect,
}: RadialInventoryProps) {
  const [i, set] = useState(0);
  return (
    <div className="p-cut p-cut--radial-inventory">
      <div
        style={{
          width: "min(100%,244px)",
          aspectRatio: "1",
          border: "3px dashed white",
          borderRadius: "50%",
          position: "relative",
          display: "grid",
          placeContent: "center",
        }}
      >
        <span key={i} data-pop>
          {items[i]?.name}
          <br />
          {items[i]?.detail}
        </span>
        {items.map((s, j) => {
          const a = (6.283 * j) / items.length;
          return (
            <button
              type="button"
              key={j}
              aria-label={s.name}
              aria-pressed={i === j}
              style={{
                position: "absolute",
                left: 50 + Math.sin(a) * 46 + "%",
                top: 50 - Math.cos(a) * 46 + "%",
                translate: "-50% -50%",
              }}
              onClick={() => {
                set(j);
                onSelect?.(j);
              }}
            >
              {s.icon}
            </button>
          );
        })}
      </div>
    </div>
  );
}
