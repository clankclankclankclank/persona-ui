import { useState } from "react";
import { Button } from "@/components/persona/button";
import { Rank } from "@/components/persona/rank";

export default function RankDemo() {
  const [rank, setRank] = useState(6);
  return (
    <div className="stack">
      <Rank label="Clock, the lookout" value={rank} />
      <Button tone="ink" onClick={() => setRank(rank === 10 ? 1 : rank + 1)}>
        Buy her a coffee
      </Button>
    </div>
  );
}
