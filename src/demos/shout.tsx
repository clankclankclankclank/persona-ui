import { Shout } from "@/components/persona/shout";

export default function ShoutDemo() {
  return (
    <div style={{ width: "min(100%, 21rem)" }}>
      <Shout every={5} lines={["Take", "everything", "but the", "dog"]} />
    </div>
  );
}
