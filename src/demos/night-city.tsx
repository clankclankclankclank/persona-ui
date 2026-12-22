import { NightCity } from "@/components/persona/night-city";

export default function NightCityDemo() {
  return (
    <NightCity>
      <p style={{ boxSizing: "border-box", minHeight: "27rem", margin: 0, padding: "2.4rem 2.6rem", font: "400 min(10cqi, 5.5rem)/0.95 var(--persona-display)", textTransform: "uppercase", transform: "skewX(-8deg)" }}>
        Everyone's
        <br />
        asleep
      </p>
    </NightCity>
  );
}
