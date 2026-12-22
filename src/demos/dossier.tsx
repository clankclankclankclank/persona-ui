import { Dossier } from "@/components/persona/dossier";
import { Glyph } from "@/components/persona/glyphs";
import { Mask } from "@/components/persona/masks";

export default function DossierDemo() {
  return (
    <Dossier
      name="Biscuit"
      arcana="The Moon"
      level={45}
      picture={<Mask name="hound" />}
      affinities={[
        { label: "Blades", icon: <Glyph name="blade" />, is: "strong" },
        { label: "Blasts", icon: <Glyph name="bomb" /> },
        { label: "Shocks", icon: <Glyph name="bolt" />, is: "weak" },
        { label: "Glares", icon: <Glyph name="eye" />, is: "null" },
        { label: "Charm", icon: <Glyph name="heart" />, is: "weak" },
        { label: "Bribes", icon: <Glyph name="coin" />, is: "drain" },
        { label: "Luck", icon: <Glyph name="star" /> },
      ]}
      stats={[
        { label: "Bite", value: 71 },
        { label: "Nose", value: 88 },
        { label: "Grit", value: 64 },
        { label: "Speed", value: 52 },
        { label: "Manners", value: 7 },
      ]}
      skills={[
        { name: "Puppy eyes", icon: <Glyph name="eye" />, cost: "8 SP", about: "One guard forgets what he was doing." },
        { name: "Dig for it", icon: <Glyph name="bag" />, cost: "14 SP", about: "Finds something. Rarely the right thing." },
        { name: "Good boy", icon: <Glyph name="heart" />, cost: "Free", about: "The whole crew gets some health back." },
      ]}
    />
  );
}
