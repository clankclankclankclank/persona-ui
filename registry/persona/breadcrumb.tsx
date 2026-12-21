import "./persona.css";
import "./breadcrumb.css";
import type { ReactNode } from "react";
import { cx } from "./cx";

export interface BreadcrumbProps {
  /** The last one is the current page and needs no href. */
  items: { label: ReactNode; href?: string }[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cx("persona-crumbs", className)}>
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            {item.href && i < items.length - 1 ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
