// Bigger with font size
import { Button } from "@/components/persona/button";

export default function Sizes() {
  return (
    <div className="row" style={{ alignItems: "center" }}>
      <Button style={{ fontSize: "1rem" }}>Small</Button>
      <Button>Usual</Button>
      <Button style={{ fontSize: "2.2rem" }}>Steal it all</Button>
    </div>
  );
}
