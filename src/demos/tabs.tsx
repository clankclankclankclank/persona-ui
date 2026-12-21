import { Tabs } from "@/components/persona/tabs";

export default function TabsDemo() {
  return (
    <Tabs
      aria-label="Floors"
      tabs={[
        { label: "Lobby", content: "Two guards, one ugly vase, no cameras by the coat check." },
        { label: "Gallery", content: "Pressure plates under the rugs. Keep to the marble." },
        { label: "Vault", content: "Time lock opens at midnight for ninety seconds." },
      ]}
    />
  );
}
