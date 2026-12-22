"use client";
import { useState, useEffect } from "react";
import "./persona.css";
export interface DialogueEngineProps {
  nodes?: { line: string; choices: [string, number][] }[];
}
export function DialogueEngine({
  nodes = [
    {
      line: "The vault is open. What now?",
      choices: [
        ["Go in", 1],
        ["Run", 2],
      ],
    },
    { line: "A calling card lies inside.", choices: [["Read it", 2]] },
    { line: "See you at midnight.", choices: [["Restart", 0]] },
  ],
}: DialogueEngineProps) {
  const [i, set] = useState(0);
  const [count, show] = useState(0);
  const node = nodes[i];
  useEffect(() => {
    const length = node?.line.length ?? 0;
    if (!length) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(length);
      return;
    }
    let cursor = 0;
    const timer = setInterval(() => {
      show(++cursor);
      if (cursor >= length) clearInterval(timer);
    }, 35);
    return () => clearInterval(timer);
  }, [i, node?.line]);
  return (
    <div className="p-cut p-cut--dialogue-engine">
      <span aria-label={node?.line} style={{ minHeight: 52 }}>
        {node?.line.slice(0, count)}
      </span>
      {node?.choices.map(([label, next]) => (
        <button
          type="button"
          key={label}
          onClick={() => {
            if (next !== i) show(0);
            set(next);
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
