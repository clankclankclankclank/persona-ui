"use client";

import "./persona.css";
import "./pagination.css";
import { cx } from "./cx";
import { pageWindow } from "./pages";

export interface PaginationProps {
  /** Starts at 1. */
  page: number;
  /** Number of pages. */
  count: number;
  /** Called with the new page number, starting at 1. */
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, count, onPageChange, className }: PaginationProps) {
  return (
    <nav aria-label="Pages" className={cx("persona-pages", className)}>
      <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        <i />
      </button>
      {pageWindow(page, count).map((n, i) =>
        n === null ? (
          <span key={`gap-${i}`} aria-hidden="true">
            …
          </span>
        ) : (
          <button key={n} type="button" aria-label={`Page ${n}`} aria-current={n === page ? "page" : undefined} onClick={() => onPageChange(n)}>
            {n}
          </button>
        ),
      )}
      <button type="button" aria-label="Next page" disabled={page >= count} onClick={() => onPageChange(page + 1)}>
        <i />
      </button>
    </nav>
  );
}
