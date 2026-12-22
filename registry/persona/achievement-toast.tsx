"use client";
import { useState, useEffect } from "react";
import "./persona.css";
export interface AchievementToastProps {
  active?: boolean;
  title?: string;
  duration?: number;
}
export function AchievementToast({
  active,
  title = "Night owl",
  duration = 2800,
}: AchievementToastProps) {
  const [i, set] = useState(0);
  useEffect(() => {
    if (!i) return;
    const t = setTimeout(() => set(0), duration);
    return () => clearTimeout(t);
  }, [i, duration]);
  useEffect(() => {
    if (active !== undefined) set(active ? 1 : 0);
  }, [active]);
  if (active !== undefined)
    return (
      <div role="status" className="p-award">
        {i > 0 && <span>★ {title}</span>}
      </div>
    );
  return (
    <div className="p-cut p-cut--achievement-toast">
      <button type="button" data-sound="unlock" onClick={() => set(i + 1)}>
        ★ Unlock
      </button>
      <div role="status">
        {i > 0 && (
          <strong style={{ display: "block", fontSize: 26 }} key={i} data-pop>
            ★ {title} +100 XP
          </strong>
        )}
      </div>
    </div>
  );
}
