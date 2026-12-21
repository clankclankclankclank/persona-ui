"use client";

import { useEffect, useRef } from "react";

/** Shows a popover for `duration` ms, then calls onDone. Escape ends it early. */
export function useSplash(open: boolean, duration: number, onDone: () => void) {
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

  return ref;
}
