import { StatTile } from "@/components/persona/stat-tile";

export default function StatTileDemo() {
  return (
    <div className="row">
      <StatTile label="Take so far" value="$2.4M" note="Up from $1.1M last job" />
      <StatTile tone="paper" label="Guards on duty" value="14" note="Two asleep" />
    </div>
  );
}
