export interface Scrap {
  char: string;
  /** Position in the whole text, used to stagger the entrance. */
  index: number;
  face: number;
  tone: number;
  tilt: number;
  size: number;
  lift: number;
  edge: string;
  cut: string;
}

const FACES = 4;
const TONES = 4;

/** mulberry32: tiny seeded generator, so server and client cut the same letters. */
function generator(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function quad(next: () => number, slack: number) {
  const j = () => Math.round(next() * slack);
  return `polygon(${j()}% ${j()}%, ${100 - j()}% ${j()}%, ${100 - j()}% ${100 - j()}%, ${j()}% ${100 - j()}%)`;
}

/** Cut text into words of paper scraps. The same text and seed always give the same result. */
export function cutLetters(text: string, seed = 1): Scrap[][] {
  const next = generator(seed);
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  let index = 0;
  let face = 0;
  let tone = 0;
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      Array.from(segmenter.segment(word), ({ segment }) => {
        // Step by 1..n-1 so neighbours never share a face or a tone.
        face = (face + 1 + Math.floor(next() * (FACES - 1))) % FACES;
        tone = (tone + 1 + Math.floor(next() * (TONES - 1))) % TONES;
        return {
          char: next() > 0.3 ? segment.toUpperCase() : segment.toLowerCase(),
          index: index++,
          face,
          tone,
          tilt: Math.round(next() * 18 - 9),
          size: Math.round(88 + next() * 34) / 100,
          lift: Math.round(next() * 16 - 8) / 100,
          edge: quad(next, 12),
          cut: quad(next, 12),
        };
      }),
    );
}
