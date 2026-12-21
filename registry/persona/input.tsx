import "./persona.css";
import "./input.css";
import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cx } from "./cx";

interface FieldProps {
  /** Printed above the field and read out with it. */
  label: ReactNode;
  /** Help under the field. Replaced by error when there is one. */
  hint?: ReactNode;
  /** Replaces the hint and marks the field invalid. */
  error?: ReactNode;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement>, FieldProps {}
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldProps {}

export function Input({ label, hint, error, className, ...rest }: InputProps) {
  const id = useId();
  return (
    <Field id={id} label={label} note={error ?? hint} invalid={!!error} className={className}>
      <input id={id} aria-invalid={!!error || undefined} aria-describedby={(error ?? hint) ? `${id}-note` : undefined} {...rest} />
    </Field>
  );
}

export function Textarea({ label, hint, error, className, ...rest }: TextareaProps) {
  const id = useId();
  return (
    <Field id={id} label={label} note={error ?? hint} invalid={!!error} className={className}>
      <textarea id={id} rows={3} aria-invalid={!!error || undefined} aria-describedby={(error ?? hint) ? `${id}-note` : undefined} {...rest} />
    </Field>
  );
}

function Field({ id, label, note, invalid, className, children }: { id: string; label: ReactNode; note: ReactNode; invalid: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={cx("persona-input", className)} data-invalid={invalid || undefined}>
      <label htmlFor={id} className="persona-label">
        {label}
      </label>
      <div className="persona-slab" data-tone="paper">
        {children}
      </div>
      {note && <p id={`${id}-note`}>{note}</p>}
    </div>
  );
}
