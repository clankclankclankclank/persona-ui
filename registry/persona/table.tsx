import "./persona.css";
import "./table.css";
import type { ReactNode } from "react";
import { cx } from "./cx";

export interface TableProps {
  /** Names the table for screen readers. */
  caption: string;
  /** Left to right. Set align to end for numbers. */
  columns: { key: string; label: ReactNode; align?: "start" | "end" }[];
  /** One object per row, keyed by column key. */
  rows: Record<string, ReactNode>[];
  className?: string;
}

export function Table({ caption, columns, rows, className }: TableProps) {
  return (
    <div className={cx("persona-table", className)} role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption className="persona-sr">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col" style={{ textAlign: column.align }}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {columns.map((column) => (
                <td key={column.key} style={{ textAlign: column.align }}>
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
