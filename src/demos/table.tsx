import { Badge } from "@/components/persona/badge";
import { Table } from "@/components/persona/table";

export default function TableDemo() {
  return (
    <Table
      caption="Loot"
      columns={[
        { key: "item", label: "Item" },
        { key: "room", label: "Room" },
        { key: "value", label: "Value", align: "end" },
        { key: "status", label: "Status" },
      ]}
      rows={[
        { item: "Plum ruby", room: "Vault", value: "$1,900,000", status: <Badge tone="ink">Ours</Badge> },
        { item: "Gold mask", room: "East wing", value: "$420,000", status: <Badge tone="ink">Ours</Badge> },
        { item: "Ugly vase", room: "Lobby", value: "$12", status: <Badge>Left it</Badge> },
      ]}
    />
  );
}
