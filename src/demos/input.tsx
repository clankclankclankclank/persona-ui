import { Input, Textarea } from "@/components/persona/input";

export default function InputDemo() {
  return (
    <div className="stack">
      <Input label="Codename" placeholder="Magpie" hint="The crew only ever uses this one." />
      <Input label="Vault code" defaultValue="12345" error="Too easy. Use six digits." />
      <Textarea label="Note for the crew" placeholder="Meet by the loading dock" />
    </div>
  );
}
