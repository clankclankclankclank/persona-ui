import { useState } from "react";
import { Turntable } from "@/components/persona/turntable";

export default function TurntableDemo() {
  const [playing, setPlaying] = useState(true);
  return <Turntable title="Last train out" artist="The Velvet Pickpockets" bpm={118} length={214} playing={playing} onPlayingChange={setPlaying} />;
}
