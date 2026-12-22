import "./bar-chart.css";
import type { CSSProperties } from "react";
import { ChartFrame, type ChartPoint } from "./chart-frame";

export interface BarChartProps {
  /** Printed on the slab and read out by screen readers. */
  title: string;
  /** Up to about ten bars. Values start at zero. */
  data: ChartPoint[];
  /** Label of the bar to pick out. The biggest one if left out. */
  highlight?: string;
  /** Turns a value into the label on its bar, like adding a currency sign. */
  format?: (value: number) => string;
  className?: string;
}

/** Torn towers. One of them gets the spotlight. */
export function BarChart({ title, data, highlight, format = String, className }: BarChartProps) {
  const max = Math.max(...data.map((point) => point.value), 0) || 1;
  const star = highlight ?? data.find((point) => point.value === max)?.label;
  return (
    <ChartFrame title={title} data={data} format={format} className={className}>
      <div className="persona-bars" aria-hidden="true">
        {data.map((point, i) => (
          <div key={point.label} className="persona-bar" data-highlight={point.label === star || undefined} style={{ "--i": i } as CSSProperties}>
            <div className="persona-bar__size" style={{ height: `${(Math.max(point.value, 0) / max) * 100}%` }}>
              <span className="persona-bar__value">{format(point.value)}</span>
            </div>
            <span className="persona-bar__label">{point.label}</span>
          </div>
        ))}
      </div>
    </ChartFrame>
  );
}
