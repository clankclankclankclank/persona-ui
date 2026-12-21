// Stopped, waiting for a press
import { useState } from "react";
import { Turntable } from "@/components/persona/turntable";

export default function Paused() {
  const [playing, setPlaying] = useState(false);
  return <Turntable title="Wake up, get up" artist="Rooftop Static" bpm={92} length={188} playing={playing} onPlayingChange={setPlaying} />;
}
