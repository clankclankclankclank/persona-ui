// Pause screen
import { useState } from "react";
import { Badge } from "@/components/persona/badge";
import { Button } from "@/components/persona/button";
import { Dossier } from "@/components/persona/dossier";
import { Glyph } from "@/components/persona/glyphs";
import { Mask } from "@/components/persona/masks";
import { PauseMenu } from "@/components/persona/pause-menu";
import { SaveSlots } from "@/components/persona/save-slots";
import { ShopCounter } from "@/components/persona/shop-counter";
import { wipe } from "@/components/persona/wipe";

const items = [
  { id: "crew", label: "Crew", hint: "Who's in, who's hurt, who's late.", picture: <Mask name="hound" /> },
  { id: "shop", label: "Shop", hint: "Ask for the back room.", picture: <Mask name="magpie" /> },
  { id: "save", label: "Save", hint: "Before you do something stupid.", picture: <Mask name="owl" /> },
];
const goods = [
  { id: "smoke", name: "Smoke bomb", price: 480, icon: <Glyph name="bomb" />, about: "Everybody coughs. You leave." },
  { id: "key", name: "Skeleton key", price: 1200, icon: <Glyph name="key" />, about: "Opens one door, then snaps in half." },
  { id: "boots", name: "Quiet boots", price: 3400, icon: <Glyph name="boot" />, about: "Worn by a ballet dancer. Allegedly.", stock: 1 },
];
const slots = [
  { id: "vault", title: "Outside the vault", note: "June 23, late night", picture: <Mask name="magpie" /> },
  { id: "diner", title: "The diner, booth four", note: "June 14, after school", picture: <Mask name="fox" /> },
  { id: "empty" },
];

export default function Pause() {
  const [item, setItem] = useState("crew");
  const [screen, setScreen] = useState("");
  const [money, setMoney] = useState(8000);
  const [bag, setBag] = useState<Record<string, number>>({});
  const [slot, setSlot] = useState("vault");

  if (!screen)
    return <PauseMenu aria-label="Pause menu" items={items} value={item} onValueChange={setItem} onSelect={(id) => wipe(() => setScreen(id))} corner={<Badge>${money.toLocaleString("en-US")}</Badge>} />;

  return (
    <div style={{ background: "#000" }}>
      {screen === "crew" && (
        <Dossier
          name="Biscuit"
          arcana="The Moon"
          level={45}
          picture={<Mask name="hound" />}
          stats={[
            { label: "Bite", value: 71 },
            { label: "Nose", value: 88 },
            { label: "Manners", value: 7 },
          ]}
          skills={[
            { name: "Puppy eyes", icon: <Glyph name="eye" />, cost: "8 SP", about: "One guard forgets what he was doing." },
            { name: "Good boy", icon: <Glyph name="heart" />, cost: "Free", about: "The whole crew gets some health back." },
          ]}
        />
      )}
      {screen === "shop" && (
        <ShopCounter
          title="Back room"
          items={goods}
          bag={bag}
          onBagChange={setBag}
          budget={money}
          onBuy={() => {
            setMoney(money - goods.reduce((sum, { id, price }) => sum + price * (bag[id] ?? 0), 0));
            setBag({});
          }}
        />
      )}
      {screen === "save" && <SaveSlots aria-label="Saved games" slots={slots} value={slot} onValueChange={setSlot} />}
      <div style={{ padding: "1rem 1.4rem" }}>
        <Button tone="paper" onClick={() => wipe(() => setScreen(""))}>
          Back
        </Button>
      </div>
    </div>
  );
}
