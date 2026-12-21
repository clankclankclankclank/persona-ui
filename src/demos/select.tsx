import { Select } from "@/components/persona/select";

export default function SelectDemo() {
  return (
    <Select label="Getaway car" defaultValue="van">
      <option value="van">Laundry van</option>
      <option value="taxi">Stolen taxi</option>
      <option value="bike">Two bicycles</option>
    </Select>
  );
}
