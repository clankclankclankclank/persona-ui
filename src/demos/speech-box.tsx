import { useState } from "react";
import { SpeechBox } from "@/components/persona/speech-box";

const lines = [
  "Guards change shift in two minutes. That's all the time we get.",
  "If it shines, it's ours. If it beeps, run.",
];

export default function SpeechBoxDemo() {
  const [run, setRun] = useState(0);
  return <SpeechBox key={run} speaker="Magpie" lines={lines} onEnd={() => setRun(run + 1)} />;
}
