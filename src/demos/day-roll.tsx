import { useState } from "react";
import { DayRoll, type Day } from "@/components/persona/day-roll";

const days: Day[] = [
  { date: "2026-06-17", weather: "cloud" },
  { date: "2026-06-18", weather: "cloud" },
  { date: "2026-06-19", weather: "sun" },
  { date: "2026-06-20", weather: "sun", note: "Case the museum with a school tour" },
  { date: "2026-06-21", weather: "cloud" },
  { date: "2026-06-22", weather: "rain" },
  { date: "2026-06-23", weather: "rain", note: "Send the calling card" },
  { date: "2026-06-24", weather: "rain" },
  { date: "2026-06-25", weather: "snow", note: "Snow in June. Blame the weather machine" },
  { date: "2026-06-26", weather: "sun" },
  { date: "2026-06-27", weather: "sun", note: "Take the ruby" },
  { date: "2026-06-28", weather: "cloud" },
];

export default function DayRollDemo() {
  const [date, setDate] = useState("2026-06-23");
  return <DayRoll days={days} value={date} onValueChange={setDate} phase="After school" deadline={{ date: "2026-06-27", label: "The big night" }} />;
}
