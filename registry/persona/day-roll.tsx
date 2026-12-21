"use client";

import "./persona.css";
import "./day-roll.css";
import { useRef, type CSSProperties, type KeyboardEvent } from "react";
import { cx } from "./cx";
import { nextIndex } from "./keys";
import { WEATHER, type Weather } from "./weather";
import { WeatherField } from "./weather-field";

export interface Day {
  /** Like "2026-04-11". Kept as text, so it's the same day everywhere. */
  date: string;
  /** Picks the icon on the tile, and the weather drawn behind today. */
  weather?: Weather;
  /** Something happening that day. Marked on the strip. */
  note?: string;
}

export interface DayRollProps {
  /** Days in order. */
  days: Day[];
  /** The date in the middle. */
  value: string;
  /** Called with a date when a day is picked. */
  onValueChange: (date: string) => void;
  /** Part of the day, like "After school". */
  phase?: string;
  /** Counts down to this date in the corner. */
  deadline?: { date: string; label: string };
  /** Language for month and weekday names. Defaults to the browser's. */
  locale?: string;
  className?: string;
}

export function DayRoll({ days, value, onValueChange, phase, deadline, locale = "en", className }: DayRollProps) {
  const active = Math.max(0, days.findIndex((day) => day.date === value));
  const today = days[active];
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const print = (date: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options }).format(new Date(date));
  const left = deadline && Math.round((Date.parse(deadline.date) - Date.parse(today.date)) / 86_400_000);

  function onKeyDown(event: KeyboardEvent) {
    const next = nextIndex(event.key, active, days.length, "horizontal");
    if (next === undefined) return;
    event.preventDefault();
    onValueChange(days[next].date);
    buttons.current[next]?.focus();
  }

  return (
    <div className={cx("persona-days", className)}>
      <div className="persona-days__month" aria-hidden="true" key={today.date.slice(0, 7)}>
        {print(today.date, { month: "long" })}
      </div>
      <WeatherField className="persona-days__sky" weather={today.weather} />
      <div className="persona-days__rail" aria-hidden="true" />

      <div role="listbox" aria-orientation="horizontal" aria-label="Day" onKeyDown={onKeyDown}>
        {days.map((day, i) => {
          const away = i - active;
          return (
            <button
              key={day.date}
              ref={(node) => {
                buttons.current[i] = node;
              }}
              type="button"
              role="option"
              aria-selected={!away}
              aria-label={`${print(day.date, { weekday: "long", day: "numeric", month: "long" })}${day.note ? `, ${day.note}` : ""}`}
              tabIndex={away ? -1 : 0}
              className="persona-days__day"
              data-past={away < 0 || undefined}
              data-off={Math.abs(away) > 4 || undefined}
              style={{ "--away": away, "--side": Math.sign(away) } as CSSProperties}
              onClick={() => onValueChange(day.date)}
            >
              <span className="persona-days__number">{print(day.date, { day: "numeric" })}</span>
              <span className="persona-days__week">{print(day.date, { weekday: "short" })}</span>
              {day.weather && (
                <svg viewBox="0 0 100 100" className="persona-days__weather">
                  <path d={WEATHER[day.weather]} />
                </svg>
              )}
              {day.note && <i className="persona-days__mark" />}
            </button>
          );
        })}
      </div>

      <div className="persona-days__slash" aria-hidden="true" key={value} />
      <p className="persona-days__phase" aria-live="polite">
        {phase && <b>{phase}</b>}
        {today.note && <span key={today.date}>{today.note}</span>}
      </p>
      {deadline && left !== undefined && left >= 0 && (
        <p className="persona-days__left">
          <strong key={left}>{left}</strong>
          <span>
            {left === 1 ? "day" : "days"} until
            <b>{deadline.label}</b>
          </span>
        </p>
      )}
    </div>
  );
}
