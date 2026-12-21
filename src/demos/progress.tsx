import { Progress } from "@/components/persona/progress";

export default function ProgressDemo() {
  return (
    <div className="stack">
      <Progress label="Drilling" value={63} />
      <Progress label="Waiting for the signal" />
    </div>
  );
}
