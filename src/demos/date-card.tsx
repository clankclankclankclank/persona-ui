import { DateCard } from "@/components/persona/date-card";

export default function DateCardDemo() {
  return (
    <div className="row">
      <DateCard date={new Date(2026, 3, 11)} weather="sun" phase="After school" />
      <DateCard date={new Date(2026, 5, 24)} weather="rain" phase="Late night" />
    </div>
  );
}
