"use client";

import "./persona.css";
import "./finisher.css";
import { useEffect, useRef, type CSSProperties } from "react";
import { Magpie } from "./magpie";
import { RansomText } from "./ransom-text";

export interface FinisherProps {
  open: boolean;
  title: string;
  /** Called when the splash ends, or early on a click or Escape. Set `open` to false here. */
  onDone: () => void;
  /** Total time on screen in milliseconds. */
  duration?: number;
}

export function Finisher({ open, title, onDone, duration = 2200 }: FinisherProps) {
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });

  useEffect(() => {
    const splash = ref.current;
    if (!open || !splash) return;
    // A popover sits in the top layer, above dialogs and any z-index.
    splash.showPopover();
    const timer = setTimeout(() => done.current(), duration);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") done.current();
    };
    addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      removeEventListener("keydown", onKey);
      splash.hidePopover();
    };
  }, [open, duration]);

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
