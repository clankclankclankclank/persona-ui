"use client";

import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(listener: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

/** True when the visitor asks their system for less motion. */
export function useStill() {
  return useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
}

/**
 * Calls `draw` every frame while the element is on screen and the tab is open.
 * With reduced motion it draws once, and again when the element changes size.
 * `time` counts only the seconds spent visible, so nothing jumps after a pause.
 */
export function useFrame(ref: RefObject<Element | null>, draw: (time: number, delta: number) => void) {
  const latest = useRef(draw);
  const still = useStill();
  useEffect(() => {
    latest.current = draw;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    let last = 0;
    let time = 0;

    const loop = (now: number) => {
      // A long gap means the tab slept: carry on as if it were one frame.
      const delta = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      time += delta;
      latest.current(time, delta);
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      last = 0;
    };

    if (still) {
      const resize = new ResizeObserver(() => latest.current(1, 0));
      resize.observe(element);
      return () => resize.disconnect();
    }
    const visible = new IntersectionObserver(([entry]) => {
      stop();
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    visible.observe(element);
    return () => {
      visible.disconnect();
      stop();
    };
  }, [ref, still]);
}
