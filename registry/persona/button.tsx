import "./persona.css";
import "./button.css";
import type { ButtonHTMLAttributes } from "react";
import { cx } from "./cx";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "main" | "paper" | "ink";
}

export function Button({ tone = "main", type = "button", className, ...rest }: ButtonProps) {
  return <button type={type} data-tone={tone} className={cx("persona-button", className)} {...rest} />;
}
