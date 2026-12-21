// Adapted from ScrollVelocity in React Bits (https://reactbits.dev).
// Copyright (c) 2026 David Haz. MIT + Commons Clause: see ./LICENSE.md.
// Used on this site only. It is not part of Persona UI and is not offered for copying.
// Changes: one strip per instance, no drag or fade options, skew always on, Persona styling.

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function useWidth(ref: React.RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.borderBoxSize?.[0]?.inlineSize ?? entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

/** A strip of words that drifts, and speeds up and leans when the page scrolls. */
export function ScrollVelocity({ children, velocity = 60, skew = 10, className }: { children: ReactNode; velocity?: number; skew?: number; className?: string }) {
  const baseX = useMotionValue(0);
  const skewX = useMotionValue(0);
  const { scrollY } = useScroll();
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const reduce = useReducedMotion();
  const copy = useRef<HTMLSpanElement>(null);
  const width = useWidth(copy);
  const x = useTransform(baseX, (v) => (width ? `${wrap(-width, 0, v)}px` : "0px"));
  const heading = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    if (factor.get() < 0) heading.current = -1;
    else if (factor.get() > 0) heading.current = 1;
    let move = heading.current * velocity * (delta / 1000);
    move += heading.current * move * factor.get();
    baseX.set(baseX.get() + move);
    const surge = Math.tanh(Math.abs(smooth.get()) / 1600);
    skewX.set(skewX.get() + (-Math.sign(move) * skew * surge - skewX.get()) * (1 - Math.exp(-delta / 110)));
  });

  return (
    <div className={className} aria-hidden="true">
      <motion.div className="bits-velocity" style={{ x, skewX }}>
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i} ref={i === 0 ? copy : undefined}>
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
