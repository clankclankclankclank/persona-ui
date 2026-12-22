"use client";

import "./line-chart.css";
import { useState, type CSSProperties } from "react";
import { ChartFrame, type ChartPoint } from "./chart-frame";
import { niceMax } from "./chart";

export interface LineChartProps {
  /** Printed on the slab and read out by screen readers. */
  title: string;
  /** In order. Values start at zero. */
  data: ChartPoint[];
  /** Label of the point the blade starts on. The last one if left out. */
  highlight?: string;
  /** An earlier run to compare with, one value per point. Drawn as a dashed line. */
  before?: number[];
  /** What to call that earlier run, like "last week". */
  beforeLabel?: string;
  /** A line that shouldn't be crossed. */
  limit?: { value: number; label: string };
  /** Turns a value into the text shown for it. */
  format?: (value: number) => string;
  className?: string;
}

/** A line cut out of halftone. Drag the blade, or use the arrow keys, to read any point. */
export function LineChart({ title, data, highlight, before, beforeLabel = "before", limit, format = String, className }: LineChartProps) {
  const [picked, setPicked] = useState<number>();
  const start = data.findIndex((point) => point.label === highlight);
  const active = Math.min(picked ?? (start < 0 ? data.length - 1 : start), data.length - 1);
  const point = data[active];

  const max = niceMax([...data.map((item) => item.value), ...(before ?? []), limit?.value ?? 0]);
  const x = (i: number) => (data.length > 1 ? (i / (data.length - 1)) * 100 : 50);
  const y = (value: number) => (Math.max(value, 0) / max) * 100;
  const line = data.map((item, i) => [x(i), 100 - y(item.value)]);
  const points = (pairs: number[][]) => pairs.map((pair) => pair.join(",")).join(" ");
  const sheet = (pairs: number[][]) => `polygon(0% 100%, ${pairs.map(([left, top]) => `${left}% ${top}%`).join(", ")}, 100% 100%)`;
  // The sheet behind is torn: extra teeth between the points, always above the line so it never hides a value.
  const torn = line.flatMap(([left, top], i) => {
    const next = line[i + 1];
    return next ? [[left, top - 7], [left + (next[0] - left) * 0.42, (top + next[1]) / 2 - 15], [left + (next[0] - left) * 0.58, (top + next[1]) / 2 - 5]] : [[left, top - 9]];
  });

  return (
    <ChartFrame title={title} data={data} format={format} className={className}>
      {point && (
        <div
          className="persona-line"
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            const at = Math.round(((event.clientX - box.left) / box.width) * (data.length - 1));
            setPicked(Math.max(0, Math.min(at, data.length - 1)));
          }}
        >
          {[1, 0.5, 0].map((part) => (
            <span key={part} className="persona-line__tick" style={{ bottom: `${part * 100}%` }} aria-hidden="true">
              {format(max * part)}
            </span>
          ))}
          <div className="persona-line__ink" aria-hidden="true">
            <div className="persona-line__torn" style={{ clipPath: sheet(torn) }} />
            <div className="persona-line__area" style={{ clipPath: sheet(line) }} />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <polyline points={points(line)} />
              <polyline points={points(line)} />
              {before && <polyline data-before points={points(before.map((value, i) => [x(i), 100 - y(value)]))} />}
            </svg>
          </div>
          {limit && (
            <div className="persona-line__limit" style={{ bottom: `${y(limit.value)}%` }} aria-hidden="true">
              <span>{limit.label}</span>
            </div>
          )}
          <i className="persona-line__blade" style={{ left: `${x(active)}%` }} />
          {data.map((item, i) => (
            <i key={item.label} className="persona-line__point" style={{ left: `${x(i)}%`, bottom: `${y(item.value)}%` }} />
          ))}
          <i className="persona-line__star" style={{ left: `${x(active)}%`, bottom: `${y(point.value)}%` }} />
          {data.map((item, i) => (
            <span key={item.label} className="persona-line__label" data-on={i === active || undefined} style={{ left: `${x(i)}%` }} aria-hidden="true">
              {item.label}
            </span>
          ))}
          <div className="persona-line__readout" style={{ left: `${x(active)}%`, "--x": x(active) } as CSSProperties} aria-hidden="true">
            <strong key={active}>{format(point.value)}</strong>
            {before?.[active] !== undefined && (
              <span>
                {format(before[active])} {beforeLabel}
              </span>
            )}
          </div>
          <input
            type="range"
            aria-label={title}
            aria-valuetext={`${point.label}: ${format(point.value)}`}
            min={0}
            max={data.length - 1}
            value={active}
            onChange={(event) => setPicked(Number(event.target.value))}
          />
        </div>
      )}
    </ChartFrame>
  );
}
