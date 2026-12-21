// Three tones
import { StatTile } from "@/components/persona/stat-tile";

export default function Tones() {
  return (
    <div className="cards">
      <StatTile label="Take so far" value="$2.4M" note="Up from $1.1M" />
      <StatTile tone="main" label="Guards" value="14" note="Two asleep" />
      <StatTile tone="paper" label="Exits" value="3" note="One has a dog" />
    </div>
  );
}
