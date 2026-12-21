import "./persona.css";
import "./button.css";
import type { ButtonHTMLAttributes } from "react";
import { cx } from "./cx";

export interface PersonaButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "red" | "paper" | "ink";
}

export function PersonaButton({ tone = "red", type = "button", className, ...rest }: PersonaButtonProps) {
  return <button type={type} data-tone={tone} className={cx("persona-button", className)} {...rest} />;
}
