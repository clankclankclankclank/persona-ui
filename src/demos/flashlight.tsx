import type { CSSProperties } from "react";
import { Flashlight } from "@/components/persona/flashlight";
import { Mask, maskNames } from "@/components/persona/masks";

const words: CSSProperties = { position: "absolute", inset: 0, display: "grid", placeItems: "center", font: "400 min(13cqi, 7rem)/0.95 var(--persona-display)", textAlign: "center", textTransform: "uppercase" };
const crowd = Array.from({ length: 15 }, (_, i) => maskNames[(i * 3) % maskNames.length]);

export default function FlashlightDemo() {
  return (
    <Flashlight
      hidden={
        <div style={{ position: "absolute", inset: "-2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(8rem, 1fr))", gap: "0.4rem", background: "var(--persona-dots) 0 0 / 11px 11px, var(--persona-main)", color: "var(--persona-ink)" }}>
          {crowd.map((name, i) => (
            <Mask key={i} name={name} style={{ width: "100%", height: "auto", rotate: `${((i * 7) % 5) * 6 - 12}deg` }} />
          ))}
          <strong style={{ ...words, color: "var(--persona-paper)", WebkitTextStroke: "0.14em #000", paintOrder: "stroke", rotate: "-4deg" }}>
            Not
            <br />
            alone
          </strong>
        </div>
      }
    >
      <div style={{ position: "relative", minHeight: "27rem", background: "repeating-linear-gradient(90deg, transparent 0 5.8rem, #1c1c1c 5.8rem 6rem), repeating-linear-gradient(transparent 0 2.8rem, #1c1c1c 2.8rem 3rem)" }}>
        <strong style={{ ...words, color: "#4a4a4a" }}>
          You're
          <br />
          alone
        </strong>
      </div>
    </Flashlight>
  );
}
