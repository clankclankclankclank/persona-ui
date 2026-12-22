import { useState } from "react";
import { LockOn } from "@/components/persona/lock-on";
import { Mask, type MaskName } from "@/components/persona/masks";

const marks: { mask: MaskName; name: string; weak: string }[] = [
  { mask: "owl", name: "The night guard", weak: "Weak to coffee" },
  { mask: "hound", name: "The guard dog", weak: "Weak to ham" },
  { mask: "moth", name: "The curator", weak: "Weak to flattery" },
];

export default function LockOnDemo() {
  const [picked, setPicked] = useState<string>();
  return (
    <LockOn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", alignItems: "center", gap: "3cqi", minHeight: "27rem", boxSizing: "border-box", padding: "3.6rem 5cqi 5rem", background: "var(--persona-dots) 0 0 / 11px 11px, var(--persona-main)", color: "var(--persona-ink)" }}>
        {marks.map(({ mask, name, weak }, i) => (
          <button key={mask} type="button" data-target={weak} aria-label={name} onClick={() => setPicked(name)} style={{ padding: 0, border: 0, outline: 0, background: "none", color: "inherit", translate: `0 ${[1, -1, 0.6][i]}rem` }}>
            <Mask name={mask} style={{ display: "block", width: "100%", height: "auto" }} />
          </button>
        ))}
      </div>
      <p role="status" style={{ position: "absolute", bottom: "1rem", left: "1.4rem", margin: 0, padding: "0.1em 1em 0.2em 0.6em", background: "var(--persona-ink)", color: "var(--persona-paper)", font: "400 1.5rem var(--persona-display)", textTransform: "uppercase", rotate: "-2deg" }}>
        {picked ? `${picked} it is` : "Who goes first?"}
      </p>
    </LockOn>
  );
}
