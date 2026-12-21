import { Meter } from "@/components/persona/meter";

export default function MeterDemo() {
  return (
    <div className="stack">
      <Meter label="Smoke bombs" value={7} />
      <Meter label="Lockpicks" value={2} max={6} />
    </div>
  );
}
