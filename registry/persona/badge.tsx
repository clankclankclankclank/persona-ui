import "./persona.css";
import "./badge.css";
import type { HTMLAttributes } from "react";
import { cx } from "./cx";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "main" | "paper" | "ink";
}

export function Badge({ tone = "main", className, ...rest }: BadgeProps) {
  return <span data-tone={tone} className={cx("persona-badge", className)} {...rest} />;
}
