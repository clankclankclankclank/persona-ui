import { SlashText } from "@/components/persona/slash-text";

export default function SlashTextDemo() {
  return (
    <SlashText every={3.2} style={{ fontSize: "min(15cqi, 8rem)" }}>
      No witnesses
    </SlashText>
  );
}
