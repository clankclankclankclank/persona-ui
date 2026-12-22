import { SlashSlides } from "@/components/persona/slash-slides";

const slides = [
  { src: "/scenes/rooftop.svg", alt: "A masked thief on a rooftop under the moon", title: "Midnight", note: "Over the roofs. Mind the water tower." },
  { src: "/scenes/museum.svg", alt: "A ruby in a glass case, crossed by lasers", title: "The ruby", note: "Third floor, five lasers, one sleepy guard." },
  { src: "/scenes/getaway.svg", alt: "A van speeding off with two masked figures inside", title: "Go go go", note: "Biscuit drives. Biscuit always drives." },
  { src: "/scenes/diner.svg", alt: "A diner with its lights on", title: "Breakfast", note: "Booth four. Pancakes are on the museum." },
];

export default function SlashSlidesDemo() {
  return <SlashSlides aria-label="How it went" slides={slides} every={3.5} />;
}
