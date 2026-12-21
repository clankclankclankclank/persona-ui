import { Button } from "@/components/persona/button";
import { Tooltip } from "@/components/persona/tooltip";

export default function TooltipDemo() {
  return (
    <Tooltip text="It's a trap. It's always a trap.">
      <Button tone="paper">Open the red door</Button>
    </Tooltip>
  );
}
