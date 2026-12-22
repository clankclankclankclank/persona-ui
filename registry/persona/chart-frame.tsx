import "./persona.css";
import "./chart.css";
import type { ReactNode } from "react";
import { cx } from "./cx";

export interface ChartPoint {
  /** Shown under the bar or point, and read out with its value. */
  label: string;
  /** Any number. The scale grows to fit the biggest one. */
  value: number;
}

/** Title slab and a data table for screen readers. Shared by the charts. */
export function ChartFrame({ title, data, format, className, children }: { title: string; data: ChartPoint[]; format: (value: number) => string; className?: string; children: ReactNode }) {
  return (
    <figure className={cx("persona-chart", className)}>
      <figcaption>{title}</figcaption>
      {children}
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
