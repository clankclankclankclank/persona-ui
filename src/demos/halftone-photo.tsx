import { HalftonePhoto } from "@/components/persona/halftone-photo";

export default function HalftonePhotoDemo() {
  return (
    <div style={{ width: "min(80%, 31rem)", margin: "0 auto", padding: "2.2rem 0 3rem" }}>
      <HalftonePhoto src="/scenes/rooftop.svg" alt="A masked thief crouched on a rooftop under a full moon" caption="Seen near the water tower" />
    </div>
  );
}
