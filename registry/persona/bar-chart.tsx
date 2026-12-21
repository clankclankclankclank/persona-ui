import { ChartFrame, type ChartPoint } from "./chart-frame";
import { niceMax } from "./chart";

export interface BarChartProps {
  /** Names the chart for screen readers and prints above it. */
  title: string;
  /** Up to about twelve bars. Values start at zero. */
  data: ChartPoint[];
  /** Label of the bar to pick out in the main colour. */
  highlight?: string;
  /** Turns a value into the label on its bar, like adding a currency sign. */
  format?: (value: number) => string;
  className?: string;
}

export function BarChart({ title, data, highlight, format = String, className }: BarChartProps) {
  const max = niceMax(data.map((point) => point.value));
  return (
    <ChartFrame title={title} data={data} max={max} format={format} className={className}>
      <div className="persona-chart__bars">
        {data.map((point) => (
          <div key={point.label} className="persona-bar" data-highlight={point.label === highlight || undefined}>
            <div className="persona-bar__size" style={{ height: `${(Math.max(point.value, 0) / max) * 100}%` }}>
              <span className="persona-bar__fill" />
              <span className="persona-chart__value">{format(point.value)}</span>
            </div>
            <span className="persona-chart__label">{point.label}</span>
          </div>
        ))}
      </div>
    </ChartFrame>
  );
}
