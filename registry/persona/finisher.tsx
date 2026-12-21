"use client";

import "./persona.css";
import "./finisher.css";
import type { CSSProperties } from "react";
import { Magpie } from "./magpie";
import { RansomText } from "./ransom-text";
import { useSplash } from "./use-splash";

export interface FinisherProps {
  open: boolean;
  title: string;
  /** Called when the splash ends, or early on a click or Escape. Set `open` to false here. */
  onDone: () => void;
  /** Total time on screen in milliseconds. */
  duration?: number;
}

export function Finisher({ open, title, onDone, duration = 2200 }: FinisherProps) {
  const ref = useSplash(open, duration, onDone);

  return (
    <>
      <span className="persona-sr" role="status">
        {open ? title : ""}
      </span>
      <div
        ref={ref}
        popover="manual"
        aria-hidden="true"
        className="persona-finisher"
        style={{ "--duration": `${duration}ms` } as CSSProperties}
        onClick={onDone}
      >
        {open && (
          <>
            <div className="persona-finisher__rays" />
            <Magpie className="persona-finisher__bird" />
            <div className="persona-finisher__band">
              <RansomText animate seed={11}>
                {title}
              </RansomText>
            </div>
          </>
        )}
      </div>
    </>
  );
}
