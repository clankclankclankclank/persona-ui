import "./persona.css";
import "./date-card.css";
import { cx } from "./cx";

const WEATHER = {
  sun: "M50 0 58 26 80 10 74 36 100 42 76 54 92 78 66 70 60 100 48 74 24 90 32 64 0 60 26 46 8 22 36 30Z",
  cloud: "M10 78 0 58 18 46 22 26 44 30 58 12 78 24 80 44 100 52 94 78Z",
  rain: "M8 50 0 34 18 26 26 8 46 14 60 0 78 10 80 26 100 32 92 50ZM20 60 32 60 22 92 12 92ZM46 60 58 60 48 100 38 100ZM72 60 84 60 74 92 64 92Z",
  snow: "M44 0 56 0 55 34 84 16 92 28 62 50 92 72 84 84 55 66 56 100 44 100 45 66 16 84 8 72 38 50 8 28 16 16 45 34Z",
};

export interface DateCardProps {
  date: Date;
  weather?: keyof typeof WEATHER;
  /** Part of the day, like "After school". */
  phase?: string;
  /** Pass a fixed zone when rendering on a server, so both sides print the same day. */
  timeZone?: string;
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
