import "./persona.css";
import "./card.css";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./cx";

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Printed on the slanted tab at the top. */
  title?: ReactNode;
  /** Sits opposite the title: a link, a badge, a button. */
  action?: ReactNode;
  /** Background of the card body. */
  tone?: "ink" | "main" | "paper";
}

export function Card({ title, action, tone = "ink", className, children, ...rest }: CardProps) {
  return (
    <section data-tone={tone} className={cx("persona-slab persona-card", className)} {...rest}>
      {(title || action) && (
        <header>
          {title && <h3>{title}</h3>}
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
