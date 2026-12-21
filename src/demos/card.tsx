import { Badge } from "@/components/persona/badge";
import { Card } from "@/components/persona/card";

export default function CardDemo() {
  return (
    <div className="cards">
      <Card title="The target" action={<Badge>Tonight</Badge>}>
        A ruby the size of a plum, third floor, behind glass.
      </Card>
      <Card title="The catch" tone="paper">
        The floor is wired. Nobody walks on it. Nobody.
      </Card>
    </div>
  );
}
