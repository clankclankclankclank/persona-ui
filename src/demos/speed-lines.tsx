import { SlashText } from "@/components/persona/slash-text";
import { SpeedLines } from "@/components/persona/speed-lines";

export default function SpeedLinesDemo() {
  return (
    <SpeedLines>
      <div style={{ display: "grid", placeItems: "center", minHeight: "27rem", color: "#fff", WebkitTextStroke: "0.4rem #000", paintOrder: "stroke" }}>
        <SlashText every={4} style={{ fontSize: "min(13cqi, 9rem)" }}>
          Now or never
        </SlashText>
      </div>
    </SpeedLines>
  );
}
