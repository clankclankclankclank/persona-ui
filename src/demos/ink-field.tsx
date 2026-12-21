import { useState } from "react";
import { InkField } from "@/components/persona/ink-field";
import { RansomText } from "@/components/persona/ransom-text";
import { Slider } from "@/components/persona/slider";

export default function InkFieldDemo() {
  const [amount, setAmount] = useState(50);
  return (
    <InkField amount={amount / 100}>
      <div style={{ display: "grid", placeContent: "center", justifyItems: "center", gap: "2.5rem", minHeight: "32rem", padding: "2rem" }}>
        <RansomText seed={6} style={{ fontSize: "clamp(2.6rem, 7vw, 6.4rem)", lineHeight: 1 }}>
          Still wet
        </RansomText>
        <div style={{ width: "min(100%, 18rem)", padding: "1rem 1.4rem", background: "#000" }}>
          <Slider label="Ink" unit="%" value={amount} onValueChange={setAmount} />
        </div>
      </div>
    </InkField>
  );
}
