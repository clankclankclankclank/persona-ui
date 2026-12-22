"use client";
import { useState, useEffect } from "react";
import "./persona.css";
export interface SceneTransitionProps {
  scenes?: React.ReactNode[];
}
export function SceneTransition({
  scenes = ["01 / MIDNIGHT", "02 / BREAK IN", "03 / ESCAPE"],
}: SceneTransitionProps) {
  const [i, set] = useState(0);
  const [run, start] = useState(0);
  useEffect(() => {
    if (!run) return;
    const t = setTimeout(
      () => set((v) => v + 1),
      matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 270,
    );
    return () => clearTimeout(t);
  }, [run]);
  return (
    <div className="p-cut p-cut--scene-transition" data-scene={i % 3}>
      <strong key={i} data-pop>
        {scenes[i % scenes.length]}
      </strong>
      <button type="button" data-sound="impact" onClick={() => start(run + 1)}>
        NEXT ▶
      </button>
      {run > 0 && <i data-slash key={run} />}
    </div>
  );
}
