import { Checkbox } from "@/components/persona/checkbox";

export default function CheckboxDemo() {
  return (
    <div className="stack">
      <Checkbox label="Cut the cameras" defaultChecked />
      <Checkbox label="Copy the keycard" />
      <Checkbox label="Bribe the night guard" disabled />
    </div>
  );
}
