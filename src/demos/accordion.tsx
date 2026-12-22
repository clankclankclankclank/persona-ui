import { Accordion } from "@/components/persona/accordion";

export default function AccordionDemo() {
  return (
    <Accordion
      defaultOpen={1}
      items={[
        { title: "Who's in the crew?", content: "Four of us. Five if the bird counts." },
        { title: "What are we taking?", content: "One painting. Leave the frame, it's hideous." },
        { title: "What if it goes wrong?", content: "Drop everything and meet at the diner." },
      ]}
    />
  );
}
