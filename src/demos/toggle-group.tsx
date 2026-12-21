import { useState } from "react";
import { ToggleGroup } from "@/components/persona/toggle-group";

export default function ToggleGroupDemo() {
  const [gear, setGear] = useState(["rope", "mask"]);
  return (
    <ToggleGroup
      aria-label="Gear"
      value={gear}
      onValueChange={setGear}
      options={[
        { value: "rope", label: "Rope" },
        { value: "mask", label: "Mask" },
        { value: "drill", label: "Drill" },
        { value: "smoke", label: "Smoke" },
      ]}
    />
  );
}
