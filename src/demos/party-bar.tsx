import { useState } from "react";
import { Button } from "@/components/persona/button";
import { Mask } from "@/components/persona/masks";
import { PartyBar } from "@/components/persona/party-bar";

export default function PartyBarDemo() {
  const [hp, setHp] = useState(312);
  return (
    <div className="stack">
      <PartyBar active name="Magpie" picture={<Mask name="magpie" />} hp={hp} maxHp={340} sp={96} maxSp={180} />
      <PartyBar name="Rust" picture={<Mask name="fox" />} hp={268} maxHp={290} sp={44} maxSp={120} />
      <PartyBar name="Biscuit" picture={<Mask name="hound" />} hp={61} maxHp={410} sp={12} maxSp={60} />
      <Button tone="ink" onClick={() => setHp(hp > 90 ? hp - 74 : 340)}>
        Take a hit
      </Button>
    </div>
  );
}
