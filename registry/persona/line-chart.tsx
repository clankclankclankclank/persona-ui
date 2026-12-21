import { ChartFrame, type ChartPoint } from "./chart-frame";
import { niceMax } from "./chart";

export interface LineChartProps {
  /** Names the chart for screen readers and prints above it. */
  title: string;
  /** In order. Values start at zero. */
  data: ChartPoint[];
  /** Label of the point whose value is always shown. */
  highlight?: string;
  /** Turns a value into the label on its point. */
  format?: (value: number) => string;
  className?: string;
}

export function LineChart({ title, data, highlight, format = String, className }: LineChartProps) {
  const max = niceMax(data.map((point) => point.value));
  const x = (i: number) => (data.length > 1 ? (i / (data.length - 1)) * 100 : 50);
  const y = (value: number) => (Math.max(value, 0) / max) * 100;
  const line = data.map((point, i) => `${x(i)},${100 - y(point.value)}`).join(" ");
  return (
    <ChartFrame title={title} data={data} max={max} format={format} className={className}>
      <svg className="persona-line" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline points={line} />
        <polyline points={line} />
      </svg>
      {data.map((point, i) => (
        <span key={point.label}>
          <span className="persona-point" style={{ left: `${x(i)}%`, bottom: `${y(point.value)}%` }} data-highlight={point.label === highlight || undefined}>
            <span className="persona-chart__value">{format(point.value)}</span>
          </span>
          <span className="persona-chart__label" style={{ left: `${x(i)}%` }}>
            {point.label}
          </span>
        </span>
      ))}
    </ChartFrame>
  );
}
