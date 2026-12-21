// Almost all ink, still
import { InkField } from "@/components/persona/ink-field";

export default function Flood() {
  return (
    <InkField amount={0.85} dot={7} speed={0.4} reactive={false}>
      <div style={{ minHeight: "20rem" }} />
    </InkField>
  );
}
