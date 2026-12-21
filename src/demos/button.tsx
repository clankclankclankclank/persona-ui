import { Button } from "@/components/persona/button";

export default function ButtonDemo() {
  return (
    <div className="row">
      <Button>Break in</Button>
      <Button tone="paper">Lie low</Button>
      <Button tone="ink">Vanish</Button>
      <Button disabled>Locked</Button>
    </div>
  );
}
