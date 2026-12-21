import { useState } from "react";
import { Button } from "@/components/persona/button";
import { Input } from "@/components/persona/input";
import { RansomText } from "@/components/persona/ransom-text";

export default function RansomTextDemo() {
  const [text, setText] = useState("Nobody saw us");
  const [seed, setSeed] = useState(4);
  return (
    <div className="stack stack--wide">
      <RansomText key={seed} animate seed={seed} style={{ fontSize: "clamp(2.4rem, 5.4vw, 5rem)", lineHeight: 1 }}>
        {text}
      </RansomText>
      <div className="row">
        <Input label="Your text" value={text} maxLength={40} onChange={(event) => setText(event.target.value)} />
        <Button onClick={() => setSeed(seed + 1)}>Cut again</Button>
      </div>
    </div>
  );
}
