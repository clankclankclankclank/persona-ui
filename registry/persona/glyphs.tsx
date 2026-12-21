import type { SVGProps } from "react";

const shapes = {
  blade: "M58 4 60 6 34 40 38 44 32 50 27 45 12 60 4 52 19 37 14 32 20 26 24 30Z",
  mask: "M2 16 18 20 32 16 46 20 62 16 56 38 44 46 36 36 28 36 20 46 8 38ZM12 25 16 34 26 32 23 27ZM52 25 41 27 38 32 48 34Z",
  shield: "M32 2 58 11 54 38 32 62 10 38 6 11ZM32 12 16 17 19 35 32 49Z",
  bag: "M22 18 24 6 40 6 42 18 54 20 60 60 4 60 10 20ZM28 18 36 18 35 12 29 12ZM28 32 24 44 31 42 30 54 41 38 34 40 37 30Z",
  boot: "M16 4 38 4 36 32 60 44 60 54 8 54 10 34ZM8 57 60 57 58 62 10 62Z",
  bolt: "M38 2 10 36 28 36 20 62 54 24 34 26Z",
  eye: "M2 32 20 16 44 14 62 32 46 48 20 50ZM32 20 22 32 32 44 42 32ZM32 27 36 32 32 37 28 32Z",
  key: "M20 6 34 10 36 26 30 32 60 56 58 62 48 60 47 54 41 54 40 48 34 48 24 38 10 38 4 24 8 10ZM18 14 12 22 18 28 25 22Z",
  star: "M32 1 40 23 63 24 45 38 52 61 32 48 12 61 19 38 1 24 24 23Z",
  coin: "M22 4 44 5 60 21 59 44 43 60 20 59 4 43 5 20ZM36 12 22 34 31 34 26 52 43 28 33 29Z",
  bomb: "M40 14 46 6 54 10 62 4 58 14 62 20 53 18 47 23 50 28 52 44 40 60 20 61 5 48 6 28 20 16 34 17ZM18 26 13 36 17 42 24 30Z",
  heart: "M32 60 4 32 6 12 20 6 32 18 44 6 58 12 60 32Z",
} as const;

export type GlyphName = keyof typeof shapes;

/** Cut-paper icons on a 64 grid. They take the text colour and size. */
export function Glyph({ name, ...rest }: { name: GlyphName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" width="1em" height="1em" fill="currentColor" fillRule="evenodd" aria-hidden="true" {...rest}>
      <path d={shapes[name]} />
    </svg>
  );
}

export const glyphNames = Object.keys(shapes) as GlyphName[];
