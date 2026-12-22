"use client";
import { useState, useRef } from "react";
import "./persona.css";
export interface StickerBoardProps {
  labels?: string[];
}
export function StickerBoard({
  labels = ["SECRET", "★", "12:00", "NO ENTRY"],
}: StickerBoardProps) {
  const drag = useRef({ x: 0, y: 0, moved: false });
  const [spots, set] = useState<Record<number, number[]>>({});
  return (
    <div className="p-cut p-cut--sticker-board">
      {labels.map((s, j) => {
        const [x, y, a] = spots[j] ?? [
          30 + (j % 2) * 40,
          30 + Math.floor(j / 2) * 33,
          j % 2 ? 12 : -10,
        ];
        return (
          <button
            type="button"
            key={j}
            style={{
              position: "absolute",
              left: x + "%",
              top: y + "%",
              rotate: a + "deg",
              translate: "-50% -50%",
              touchAction: "none",
              fontSize: 18,
            }}
            onPointerDown={(e) => {
              drag.current = { x: e.clientX, y: e.clientY, moved: false };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
              if (
                Math.hypot(
                  e.clientX - drag.current.x,
                  e.clientY - drag.current.y,
                ) < 4
              )
                return;
              drag.current.moved = true;
              const r = e.currentTarget.parentElement!.getBoundingClientRect();
              set({
                ...spots,
                [j]: [
                  Math.max(
                    18,
                    Math.min(82, ((e.clientX - r.left) * 100) / r.width),
                  ),
                  Math.max(
                    10,
                    Math.min(90, ((e.clientY - r.top) * 100) / r.height),
                  ),
                  a,
                ],
              });
            }}
            onClick={(e) => {
              if (!e.detail || !drag.current.moved)
                set({ ...spots, [j]: [x, y, a + 15] });
            }}
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}
