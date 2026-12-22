import { useState } from "react";
import { Glyph } from "@/components/persona/glyphs";
import { ShopCounter } from "@/components/persona/shop-counter";
import { toast } from "@/components/persona/toast";

const items = [
  { id: "smoke", name: "Smoke bomb", price: 480, icon: <Glyph name="bomb" />, about: "Everybody coughs. You leave.", stock: 9 },
  { id: "key", name: "Skeleton key", price: 1200, icon: <Glyph name="key" />, about: "Opens one door, then snaps in half." },
  { id: "boots", name: "Quiet boots", price: 3400, icon: <Glyph name="boot" />, about: "Worn by a ballet dancer. Allegedly.", stock: 1 },
  { id: "mask", name: "Spare mask", price: 900, icon: <Glyph name="mask" />, about: "For when the first one gets famous." },
  { id: "bag", name: "Bigger bag", price: 2600, icon: <Glyph name="bag" />, about: "Holds one more painting than the last bag.", stock: 1 },
];

export default function ShopCounterDemo() {
  const [bag, setBag] = useState<Record<string, number>>({ smoke: 2, key: 1 });
  return (
    <ShopCounter
      title="Back room"
      items={items}
      bag={bag}
      onBagChange={setBag}
      budget={8000}
      onBuy={() => {
        toast("Pleasure doing business");
        setBag({});
      }}
    />
  );
}
