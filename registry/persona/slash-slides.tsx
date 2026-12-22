"use client";

import "./persona.css";
import "./slash-slides.css";
import { useEffect, useState, type CSSProperties } from "react";
import { cx } from "./cx";
import { useStill } from "./use-frame";

export interface SlashSlidesProps {
  "aria-label": string;
  /** Pictures in order. */
  slides: { src: string; /** What's in the picture. */ alt: string; /** Printed big. */ title: string; /** A line under the title. */ note?: string }[];
  /** Seconds on each picture. It waits while someone points at it or tabs into it. Leave it out to only move by hand. */
  every?: number;
  /** Width divided by height. */
  ratio?: number;
  className?: string;
}

const BANDS = 5;

/** A slideshow that changes in slanted strips, shot in from above and below. */
export function SlashSlides({ slides, every, ratio = 16 / 9, className, "aria-label": label }: SlashSlidesProps) {
  const [{ now, last, back }, setTurn] = useState({ now: 0, last: 0, back: false });
  const [held, setHeld] = useState(false);
  const still = useStill();
  const count = slides.length;
  const go = (to: number, reverse = to < now) => to !== now && setTurn({ now: to, last: now, back: reverse });

  useEffect(() => {
    if (!every || held || still || count < 2) return;
    const timer = setTimeout(() => setTurn({ now: (now + 1) % count, last: now, back: false }), every * 1000);
    return () => clearTimeout(timer);
  }, [every, held, still, now, count]);

  const slide = slides[now];
  if (!slide) return null;
  return (
    <section
      aria-roledescription="slideshow"
      aria-label={label}
      className={cx("persona-slides", className)}
      style={{ "--ratio": ratio } as CSSProperties}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="persona-slides__view">
        <img src={slides[last].src} alt="" />
        <div key={now} className="persona-slides__bands" data-back={back || undefined}>
          {Array.from({ length: BANDS }, (_, i) => (
            <span key={i} style={{ "--i": back ? BANDS - 1 - i : i, "--from": i / BANDS, "--to": (i + 1) / BANDS, "--side": i % 2 ? 1 : -1 } as CSSProperties}>
              <img src={slide.src} alt={i ? "" : slide.alt} />
            </span>
          ))}
        </div>
      </div>
      <div className="persona-slides__text" aria-live={every && !held ? "off" : "polite"}>
        <strong key={now}>{slide.title}</strong>
        {slide.note && <span key={`${now} note`}>{slide.note}</span>}
      </div>
      <div className="persona-slides__keys">
        <button type="button" aria-label="Previous picture" onClick={() => go((now - 1 + count) % count, true)} />
        {slides.map((item, i) => (
          <button key={i} type="button" aria-label={`Picture ${i + 1}: ${item.title}`} aria-current={i === now || undefined} onClick={() => go(i)}>
            <img src={item.src} alt="" />
          </button>
        ))}
        <button type="button" aria-label="Next picture" onClick={() => go((now + 1) % count, false)} />
      </div>
    </section>
  );
}
