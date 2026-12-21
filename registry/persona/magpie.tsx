import type { SVGProps } from "react";

/** The house thief. Body draws in `currentColor`, markings in paper and red. */
export function Magpie(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 130" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M4 82 32 64 52 60 60 4 78 34 92 0 100 36 120 8 118 44 144 24 132 60 140 74 199 58 172 78 197 82 166 90 188 104 140 94 112 108 104 126 100 111 92 124 90 110 56 104 32 90Z"
      />
      <path fill="var(--persona-paper)" d="M62 70 74 42 86 62 98 48 104 66 122 78 82 84ZM52 99 82 90 110 101 88 106Z" />
      <path fill="var(--persona-main)" d="M30 73 44 69 38 79Z" />
    </svg>
  );
}
