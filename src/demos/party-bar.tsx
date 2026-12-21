import { PartyBar } from "@/components/persona/party-bar";

export default function PartyBarDemo() {
  return (
    <div className="stack">
      <PartyBar name="Magpie" hp={312} maxHp={340} sp={96} maxSp={180} />
      <PartyBar name="Wren" hp={140} maxHp={290} sp={210} maxSp={220} />
      <PartyBar name="Jay" hp={41} maxHp={410} sp={60} maxSp={90} />
    </div>
  );
}
