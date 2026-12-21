// Calm to caught
import { AlertGauge } from "@/components/persona/alert-gauge";

export default function Levels() {
  return (
    <div className="cards">
      <AlertGauge label="Lobby" value={10} />
      <AlertGauge label="Gallery" value={55} />
      <AlertGauge label="Vault" value={100} />
    </div>
  );
}
