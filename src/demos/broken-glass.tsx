import { BrokenGlass } from "@/components/persona/broken-glass";

export default function BrokenGlassDemo() {
  return (
    <BrokenGlass>
      <p style={{ width: "fit-content", minHeight: "27rem", boxSizing: "border-box", margin: 0, padding: "2.6rem", font: "400 min(11cqi, 6.4rem)/0.95 var(--persona-display)", textTransform: "uppercase", transform: "skewX(-8deg)", WebkitTextStroke: "0.12em #000", paintOrder: "stroke" }}>
        Hit it
        <br />
        again
      </p>
    </BrokenGlass>
  );
}
