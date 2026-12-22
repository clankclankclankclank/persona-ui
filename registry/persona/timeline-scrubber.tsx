"use client";
import { useState } from "react";
import "./persona.css";
export interface TimelineScrubberProps {
  panels?: React.ReactNode[];
  onChange?: (index: number) => void;
}
export function TimelineScrubber({
  panels = ["THE TIP", "INFILTRATE", "THE CHASE", "ESCAPE"],
  onChange,
}: TimelineScrubberProps) {
  const [i, set] = useState(0);
  return (
    <div className="p-cut p-cut--timeline-scrubber">
      <svg
        key={"frame" + i}
        data-pop
        aria-hidden
        viewBox="0 0 360 126"
        width="100%"
      >
        <path fill="var(--m)" d="M0 22L355 0 343 116 8 126Z" />
        <circle cx={65 + ((i * 68) % 230)} cy="59" r="38" fill="var(--p)" />
        {Array.from({ length: 25 }, (_, j) => {
          const height = 18 + ((j * 31 + i * 23) % 64);
          return (
            <g key={j} transform={`translate(${j * 15} ${123 - height})`}>
              <path fill="var(--i)" d={`M0 0h16v${height}H0Z`} />
              {j % 3 !== 0 && (
                <path
                  stroke="var(--p)"
                  strokeWidth="3"
                  strokeDasharray="4 5"
                  d="M5 6v14M11 6v14"
                />
              )}
            </g>
          );
        })}
        <path stroke="var(--i)" strokeWidth="4" d="M0 58L360 10M0 66L360 18" />
      </svg>
      <span>
        CHAPTER 0{i + 1} / {panels.length}
      </span>
      <strong key={i} data-pop>
        {panels[i]}
      </strong>
      <input
        aria-label="Chapter"
        type="range"
        min={0}
        max={panels.length - 1}
        value={i}
        onChange={(e) => {
          set(+e.target.value);
          onChange?.(+e.target.value);
        }}
      />
    </div>
  );
}
