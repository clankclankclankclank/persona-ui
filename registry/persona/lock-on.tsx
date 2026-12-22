"use client";

import "./persona.css";
import "./lock-on.css";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "./cx";
import { useStill } from "./use-frame";

export interface LockOnProps {
  /** The area the sight works in. It locks on to buttons, links, and anything with data-target. */
  children: ReactNode;
  /** Printed on the tag while locked. A data-target with a value prints that instead. */
  label?: string;
  /** Space between a target and the brackets, in pixels. */
  gap?: number;
  /** Goes round the targets by itself while nobody is pointing. Turn it off when it is only a cursor. */
  idle?: boolean;
  className?: string;
}

const targets = "button:not(:disabled), a[href], [data-target]";

/** A sight for a cursor. Near a target it lets go of the pointer, snaps round the thing, and names it. */
export function LockOn({ children, label = "Locked", gap = 10, idle = true, className }: LockOnProps) {
  const area = useRef<HTMLDivElement>(null);
  const sight = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"idle" | "mouse" | "keys">("idle");
  const [name, setName] = useState<string>();
  const still = useStill();

  function put(x: number, y: number, width: number, height: number) {
    for (const [key, value] of Object.entries({ x, y, w: width, h: height })) sight.current?.style.setProperty(`--${key}`, `${value}px`);
  }
  function lock(target: Element) {
    const [box, home] = [target.getBoundingClientRect(), area.current!.getBoundingClientRect()];
    // Inside a zoomed parent the two measures differ; this takes the zoom back out.
    const zoom = home.width / area.current!.offsetWidth || 1;
    put((box.left - home.left + box.width / 2) / zoom, (box.top - home.top + box.height / 2) / zoom, box.width / zoom + gap * 2, box.height / zoom + gap * 2);
    setName(target.getAttribute("data-target") || label);
  }

  // Until someone takes over, it goes round the targets by itself.
  useEffect(() => {
    if (mode !== "idle") return;
    if (!idle) {
      put(-99, -99, 46, 46);
      setName(undefined);
      return;
    }
    let turn = 0;
    const next = () => {
      const all = area.current?.querySelectorAll(targets);
      if (all?.length) lock(all[turn++ % all.length]);
    };
    const first = setTimeout(next, 150);
    const timer = still ? 0 : setInterval(next, 1500);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [mode, still, label, gap, idle]);

  return (
    <div
      ref={area}
      className={cx("persona-lock", className)}
      data-mode={mode}
      data-locked={name !== undefined || undefined}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        setMode("mouse");
        const target = (event.target as Element).closest(targets);
        if (target && area.current!.contains(target)) return lock(target);
        const home = area.current!.getBoundingClientRect();
        put(event.clientX - home.left, event.clientY - home.top, 46, 46);
        setName(undefined);
      }}
      onPointerLeave={() => setMode("idle")}
      onFocus={(event) => {
        if (!event.target.matches(":focus-visible")) return;
        const target = event.target.closest(targets);
        if (!target) return;
        setMode("keys");
        lock(target);
      }}
      onBlur={(event) => {
        if (mode === "keys" && !event.currentTarget.contains(event.relatedTarget)) setMode("idle");
      }}
    >
      {children}
      <div ref={sight} className="persona-lock__sight" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <span className="persona-lock__dot" />
        {name !== undefined && (
          <b key={name} className="persona-lock__tag">
            {name}
          </b>
        )}
      </div>
    </div>
  );
}
