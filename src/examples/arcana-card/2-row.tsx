// A row of bonds
import { ArcanaCard } from "@/components/persona/arcana-card";

const bonds = [
  { arcana: "star", subtitle: "Wren", rank: 7 },
  { arcana: "tower", subtitle: "The curator", rank: 2 },
  { arcana: "lovers", subtitle: "The twins", rank: 3 },
] as const;

export default function BondRow() {
  return (
    <div className="cards">
      {bonds.map((bond) => (
        <ArcanaCard key={bond.arcana} {...bond} />
      ))}
    </div>
  );
}
