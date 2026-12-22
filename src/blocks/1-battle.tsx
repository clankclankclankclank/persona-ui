// Battle
import { useState } from "react";
import { Button } from "@/components/persona/button";
import { ComboCounter } from "@/components/persona/combo-counter";
import { CommandWheel } from "@/components/persona/command-wheel";
import { Glyph } from "@/components/persona/glyphs";
import { Mask } from "@/components/persona/masks";
import { PartyBar } from "@/components/persona/party-bar";
import { Results } from "@/components/persona/results";
import { wipe } from "@/components/persona/wipe";

const commands = [
  { id: "strike", label: "Strike", icon: <Glyph name="blade" />, hint: "A clean hit with whatever's in your hand." },
  { id: "mask", label: "Unmask", icon: <Glyph name="mask" />, hint: "Let the other you do the talking.", cost: "12 SP" },
  { id: "tools", label: "Tools", icon: <Glyph name="bag" />, hint: "Smoke bombs, lockpicks, half a sandwich." },
  { id: "guard", label: "Guard", icon: <Glyph name="shield" />, hint: "Take half damage until your next turn." },
  { id: "run", label: "Bail out", icon: <Glyph name="boot" />, hint: "There's no shame in a window." },
];
const damage: Record<string, number> = { strike: 12, mask: 30, tools: 18 };

export default function Battle() {
  const [command, setCommand] = useState("strike");
  const [hits, setHits] = useState(0);
  const [guard, setGuard] = useState(100);
  const [health, setHealth] = useState(312);
  const [spirit, setSpirit] = useState(96);
  const [won, setWon] = useState(false);

  const attack = (id: string) => {
    if (id === "run") return again();
    if (guard === 0 || (id === "mask" && spirit < 12)) return;
    setHealth(Math.max(1, health - (id === "guard" ? 16 : 32)));
    if (id === "guard") return;
    const left = Math.max(0, guard - damage[id]);
    setHits(hits + 1);
    setGuard(left);
    if (id === "mask") setSpirit(spirit - 12);
    if (left === 0) setTimeout(() => wipe(() => setWon(true)), 700);
  };
  const again = () =>
    wipe(() => {
      setWon(false);
      setGuard(100);
      setHealth(312);
      setSpirit(96);
      setHits(0);
    });

  if (won)
    return (
      <Results
        title="Lights out"
        tally={[
          { label: "Experience", value: 3120 },
          { label: "In his pockets", value: 480, prefix: "$" },
        ]}
        crew={[
          { name: "Magpie", picture: <Mask name="magpie" />, level: 42, from: 0.55, to: 1.2 },
          { name: "Rust", picture: <Mask name="fox" />, level: 40, from: 0.2, to: 0.75 },
        ]}
        loot={[{ label: "Gallery key", icon: <Glyph name="key" /> }]}
      >
        <Button tone="ink" onClick={again}>
          Fight him again
        </Button>
      </Results>
    );

  return (
    <div style={{ display: "flex", flexWrap: "wrap", background: "#000" }}>
      <div style={{ flex: "3 1 min(100%, 27rem)" }}>
        <CommandWheel aria-label="Battle commands" commands={commands} value={command} onValueChange={setCommand} onCommit={attack} />
      </div>

      <div style={{ flex: "2 1 min(100%, 22rem)", position: "relative", isolation: "isolate", display: "grid", alignContent: "space-between", minHeight: "26rem", padding: "1.2rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", zIndex: -2, inset: 0, background: "var(--persona-dots) 0 0 / 11px 11px, var(--persona-main)", clipPath: "polygon(38% 0, 100% 0, 100% 100%, 12% 100%, 30% 58%, 22% 52%)" }} />
        <Mask key={hits} name="owl" style={{ position: "absolute", zIndex: -1, right: "4%", bottom: "-6%", height: "88%", rotate: `${guard === 0 ? 38 : (hits % 3) * 6 - 6}deg`, filter: "drop-shadow(10px 8px 0 var(--persona-ink))" }} />
        <div style={{ width: "min(100%, 19rem)" }}>
          <PartyBar name="Night guard" picture={<Mask name="owl" />} hp={guard} maxHp={100} sp={20} maxSp={40} />
        </div>
        <ComboCounter hits={hits} damage={100 - guard} onDrop={() => setHits(0)} />
      </div>

      <div style={{ flex: "1 1 100%", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))", gap: "1rem 1.6rem", padding: "1.1rem 1.4rem" }}>
        <PartyBar active name="Magpie" picture={<Mask name="magpie" />} hp={health} maxHp={340} sp={spirit} maxSp={180} />
        <PartyBar name="Rust" picture={<Mask name="fox" />} hp={268} maxHp={290} sp={44} maxSp={120} />
        <PartyBar name="Lamp" picture={<Mask name="moth" />} hp={38} maxHp={210} sp={140} maxSp={160} />
      </div>
    </div>
  );
}
