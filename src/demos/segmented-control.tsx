import { useState } from "react";
import { SegmentedControl } from "@/components/persona/segmented-control";

export default function SegmentedControlDemo() {
  const [pace, setPace] = useState("quiet");
  return (
    <SegmentedControl
      aria-label="Pace"
      value={pace}
      onValueChange={setPace}
      options={[
        { value: "quiet", label: "Quiet" },
        { value: "quick", label: "Quick" },
        { value: "loud", label: "Loud" },
      ]}
    />
  );
}
