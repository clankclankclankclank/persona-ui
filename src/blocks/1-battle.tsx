// Battle
import { useState } from "react";
import { ComboCounter } from "@/components/persona/combo-counter";
import { CommandWheel } from "@/components/persona/command-wheel";
import { Glyph } from "@/components/persona/glyphs";
import { Mask } from "@/components/persona/masks";
import { PartyBar } from "@/components/persona/party-bar";
import { SpeechBox } from "@/components/persona/speech-box";

const commands = [
  { id: "strike", label: "Strike", icon: <Glyph name="blade" />, hint: "A clean hit with whatever's in your hand." },
  { id: "mask", label: "Unmask", icon: <Glyph name="mask" />, hint: "Let the other you do the talking.", cost: "12 SP" },
  { id: "tools", label: "Tools", icon: <Glyph name="bag" />, hint: "Smoke bombs, lockpicks, half a sandwich." },
  { id: "guard", label: "Guard", icon: <Glyph name="shield" />, hint: "Take half damage until your next turn." },
  { id: "run", label: "Bail out", icon: <Glyph name="boot" />, hint: "There's no shame in a window." },
];

export default function Battle() {
  const [command, setCommand] = useState("strike");
  const [hits, setHits] = useState(0);
  const [guard, setGuard] = useState(100);
  const attack = (id: string) => {
    if (id !== "strike" && id !== "mask") return;
    setHits(hits + 1);
    setGuard(Math.max(0, guard - (id === "mask" ? 30 : 12)));
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 3fr) minmax(16rem, 2fr)", gap: "1.5rem", padding: "1.5rem", background: "#000" }}>
      <div style={{ display: "grid", gap: "1rem" }}>
        <SpeechBox key={guard > 0 ? "awake" : "down"} speaker="Night guard" lines={[guard > 0 ? "Hey! Nobody's allowed in the gallery after hours." : "Okay, okay. I didn't see anything."]} onEnd={() => {}} />
        <CommandWheel aria-label="Battle commands" commands={commands} value={command} onValueChange={setCommand} onCommit={attack} />
      </div>
      <div style={{ display: "grid", alignContent: "space-between", gap: "1.5rem" }}>
        <div style={{ display: "grid", justifyItems: "center", gap: "1rem" }}>
          <Mask name="hound" style={{ width: "min(100%, 11rem)" }} />
          <PartyBar name="Guard" hp={guard} maxHp={100} sp={0} maxSp={1} />
        </div>
        <ComboCounter hits={hits} onDrop={() => setHits(0)} />
        <div className="stack">
          <PartyBar name="Magpie" hp={312} maxHp={340} sp={96} maxSp={180} />
          <PartyBar name="Rust" hp={268} maxHp={290} sp={44} maxSp={120} />
        </div>
      </div>
    </div>
  );
}
