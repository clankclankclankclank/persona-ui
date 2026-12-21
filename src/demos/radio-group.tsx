import { useState } from "react";
import { RadioGroup } from "@/components/persona/radio-group";

export default function RadioGroupDemo() {
  const [way, setWay] = useState("roof");
  return (
    <RadioGroup
      label="Way in"
      value={way}
      onValueChange={setWay}
      options={[
        { value: "roof", label: "Through the skylight" },
        { value: "sewer", label: "Up from the sewer" },
        { value: "door", label: "Front door, smiling" },
      ]}
    />
  );
}
