import "./persona.css";
import "./ransom-text.css";
import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "./cx";
import { cutLetters } from "./ransom";

export interface RansomTextProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  children: string;
  /** The element to render, like h1 for a page title. */
  as?: "span" | "p" | "h1" | "h2" | "h3";
  /** Change it to deal a different set of letters. */
  seed?: number;
  /** Slam the letters in one after another on mount. */
  animate?: boolean;
}

export function RansomText({ children, as: Tag = "span", seed = 1, animate = false, className, ...rest }: RansomTextProps) {
  return (
    <Tag className={cx("persona-ransom", animate && "persona-ransom--animate", className)} {...rest}>
      <span className="persona-sr">{children}</span>
      <span aria-hidden="true" className="persona-ransom__words">
        {cutLetters(children, seed).map((word, w) => (
          <span key={w} className="persona-ransom__word">
            {word.map((s) => (
              <span
                key={s.index}
                className="persona-ransom__scrap"
                data-face={s.face}
                data-tone={s.tone}
                style={
                  {
                    "--i": s.index,
                    "--tilt": `${s.tilt}deg`,
                    "--size": s.size,
                    "--lift": `${s.lift}em`,
                    "--edge": s.edge,
                    "--cut": s.cut,
                  } as CSSProperties
                }
              >
                {s.char}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
}
