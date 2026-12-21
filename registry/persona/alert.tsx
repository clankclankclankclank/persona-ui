import "./persona.css";
import "./alert.css";
import type { ReactNode } from "react";
import { cx } from "./cx";

export interface AlertProps {
  /** The headline. Keep it short; the details go in children. */
  title: ReactNode;
  children?: ReactNode;
  /** "danger" is announced to screen readers at once. */
  tone?: "note" | "danger";
  className?: string;
}

export function Alert({ title, children, tone = "note", className }: AlertProps) {
  return (
    <div role={tone === "danger" ? "alert" : "status"} data-tone={tone === "danger" ? "main" : "paper"} className={cx("persona-slab persona-alert", className)}>
      <span className="persona-alert__mark" aria-hidden="true">
        {tone === "danger" ? "!" : "?"}
      </span>
      <div>
        <strong>{title}</strong>
        {children}
      </div>
    </div>
  );
}
