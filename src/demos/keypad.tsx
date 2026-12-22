import { useState } from "react";
import { Keypad } from "@/components/persona/keypad";

export default function KeypadDemo() {
  const [code, setCode] = useState("9");
  const verdict = code.length < 4 ? undefined : code === "0912" ? "right" : "wrong";
  return (
    <div style={{ padding: "1.6rem 1rem 1.2rem" }}>
      <Keypad
        aria-label="Door code"
        value={code}
        onValueChange={setCode}
        verdict={verdict}
      />
      <p style={{ margin: 0, textAlign: "center" }}>{verdict === "right" ? "You're in." : verdict === "wrong" ? "No. Delete it and look at the desk calendar." : "The guard uses a birthday: 0912."}</p>
    </div>
  );
}
