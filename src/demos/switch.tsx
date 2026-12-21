import { useState } from "react";
import { Switch } from "@/components/persona/switch";

export default function SwitchDemo() {
  const [lights, setLights] = useState(true);
  const [alarm, setAlarm] = useState(false);
  return (
    <div className="stack">
      <Switch label="Gallery lights" checked={lights} onCheckedChange={setLights} />
      <Switch label="Alarm" checked={alarm} onCheckedChange={setAlarm} />
    </div>
  );
}
