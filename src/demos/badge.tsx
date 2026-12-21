import { Badge } from "@/components/persona/badge";

export default function BadgeDemo() {
  return (
    <div className="row">
      <Badge>Wanted</Badge>
      <Badge tone="paper">New</Badge>
      <Badge tone="ink">Sold out</Badge>
    </div>
  );
}
