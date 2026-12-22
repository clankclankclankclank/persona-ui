import { BladeCompare } from "@/components/persona/blade-compare";

export default function BladeCompareDemo() {
  return (
    <BladeCompare
      aria-label="How much of nine o'clock to show"
      before={{ src: "/scenes/museum.svg", alt: "A ruby in a glass case, crossed by lasers", label: "9 pm" }}
      after={{ src: "/scenes/museum-after.svg", alt: "The same case with only a calling card in it", label: "9:04 pm" }}
    />
  );
}
