import "./persona.css";
import "./table.css";
import type { ReactNode } from "react";
import { cx } from "./cx";

export interface TableProps {
  caption: string;
  columns: { key: string; label: ReactNode; align?: "start" | "end" }[];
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
