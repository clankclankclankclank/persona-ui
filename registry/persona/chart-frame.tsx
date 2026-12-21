import "./persona.css";
import "./chart.css";
import type { ReactNode } from "react";
import { cx } from "./cx";

export interface ChartPoint {
  /** Shown under the bar or point, and read out with its value. */
  label: string;
  /** Any number. The axis grows to fit the biggest one. */
  value: number;
}

/** Axis, gridlines and a data table for screen readers. Shared by the charts. */
export function ChartFrame({ title, data, max, format, className, children }: { title: string; data: ChartPoint[]; max: number; format: (value: number) => string; className?: string; children: ReactNode }) {
  return (
    <figure className={cx("persona-chart", className)}>
      <figcaption className="persona-label">{title}</figcaption>
      <div className="persona-chart__plot" aria-hidden="true">
        {[1, 0.5, 0].map((part) => (
          <span key={part} className="persona-chart__tick" style={{ bottom: `${part * 100}%` }}>
            {format(max * part)}
          </span>
        ))}
        {children}
      </div>
      <table className="persona-sr">
        <caption>{title}</caption>
        <tbody>
          {data.map((point) => (
            <tr key={point.label}>
              <th scope="row">{point.label}</th>
              <td>{format(point.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
