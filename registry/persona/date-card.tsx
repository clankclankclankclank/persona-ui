import "./persona.css";
import "./date-card.css";
import { cx } from "./cx";
import { WEATHER, type Weather } from "./weather";

export interface DateCardProps {
  /** The day to show. */
  date: Date;
  /** Picks the icon. */
  weather?: Weather;
  /** Part of the day, like "After school". */
  phase?: string;
  /** Pass a fixed zone when rendering on a server, so both sides print the same day. */
  timeZone?: string;
  /** Language for the weekday name, like "ja". Defaults to the browser's. */
  locale?: string;
  className?: string;
}

export function DateCard({ date, weather, phase, timeZone, locale = "en", className }: DateCardProps) {
  const part = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { timeZone, ...options }).format(date);
  return (
    <div className={cx("persona-date", className)}>
      <time dateTime={date.toISOString()}>
        <span className="persona-date__month">{part({ month: "numeric" })}</span>
        <span className="persona-sr">/</span>
        <span className="persona-date__day">{part({ day: "numeric" })}</span>
        <span className="persona-date__week">{part({ weekday: "short" })}</span>
      </time>
      {weather && (
        <svg viewBox="0 0 100 100" role="img" aria-label={weather}>
          <path d={WEATHER[weather]} />
        </svg>
      )}
      {phase && <span className="persona-date__phase">{phase}</span>}
    </div>
  );
}
