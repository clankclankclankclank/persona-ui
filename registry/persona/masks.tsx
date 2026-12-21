import type { SVGProps } from "react";

const ink = "var(--persona-ink)";
const paper = "var(--persona-paper)";
const main = "var(--persona-main)";
const deep = "var(--persona-deep)";

/* Each face is built from facets on a 300 by 400 grid: lit side, dark side, then features. */
const faces = {
  magpie: (
    <>
      <path d="M150 20 176 74 214 40 212 92 262 84 232 132 268 170 224 184 216 250 176 306 150 392 124 306 84 250 76 184 32 170 68 132 38 84 88 92 86 40 124 74Z" fill={ink} stroke={paper} strokeWidth="6" />
      <path d="M150 20 176 74 214 40 212 92 262 84 232 132 268 170 224 184 150 150Z" fill={deep} />
      <path d="M72 150 128 168 142 206 112 222 84 204ZM228 150 172 168 158 206 188 222 216 204Z" fill={paper} />
      <path d="M96 176 120 184 124 204 104 206ZM204 176 180 184 176 204 196 206Z" fill={main} />
      <path d="M150 190 178 252 164 320 150 392Z" fill={paper} />
      <path d="M150 190 122 252 136 320 150 392Z" fill={main} />
      <path d="M150 110 160 140 150 164 140 140Z" fill={paper} />
    </>
  ),
  fox: (
    <>
      <path d="M34 18 104 92 150 78 196 92 266 18 262 150 236 214 190 262 150 366 110 262 64 214 38 150Z" fill={paper} />
      <path d="M150 78 196 92 266 18 262 150 236 214 190 262 150 366Z" fill={main} />
      <path d="M50 56 92 106 60 138ZM250 56 208 106 240 138Z" fill={ink} />
      <path d="M62 160 132 186 124 214 88 208ZM238 160 168 186 176 214 212 208Z" fill={ink} />
      <path d="M92 182 114 190 110 204 96 200Z" fill={main} />
      <path d="M208 182 186 190 190 204 204 200Z" fill={paper} />
      <path d="M150 300 178 316 150 366 122 316Z" fill={ink} />
      <path d="M150 96 158 128 150 150 142 128Z" fill={ink} />
      <path d="M40 224 100 250M44 252 100 266M260 224 200 250M256 252 200 266" stroke={ink} strokeWidth="5" />
    </>
  ),
  moth: (
    <>
      <path d="M150 90C128 40 92 22 44 16 78 44 104 62 138 104ZM150 90C172 40 208 22 256 16 222 44 196 62 162 104Z" fill={paper} />
      <path d="M150 96 236 84 284 150 262 236 206 262 176 330 150 352 124 330 94 262 38 236 16 150 64 84Z" fill={ink} stroke={paper} strokeWidth="6" />
      <path d="M150 96 236 84 284 150 262 236 206 262 176 330 150 352Z" fill={deep} />
      <path d="M36 152 108 134 140 190 100 226 56 208ZM264 152 192 134 160 190 200 226 244 208Z" fill={paper} />
      <path d="M62 162 102 152 122 188 98 206 72 196ZM238 162 198 152 178 188 202 206 228 196Z" fill={main} />
      <path d="M86 168 104 166 110 186 94 194ZM214 168 196 166 190 186 206 194Z" fill={ink} />
      <path d="M150 220 164 262 150 330 136 262Z" fill={paper} />
      <path d="M104 262 120 268 122 292ZM196 262 180 268 178 292Z" fill={main} />
    </>
  ),
  hound: (
    <>
      <path d="M150 64 206 72 268 40 288 180 244 172 230 232 196 286 186 356 150 376 114 356 104 286 70 232 56 172 12 180 32 40 94 72Z" fill={main} />
      <path d="M150 64 206 72 268 40 288 180 244 172 230 232 196 286 186 356 150 376Z" fill={ink} stroke={paper} strokeWidth="6" />
      <path d="M32 40 94 72 60 164 12 180Z" fill={ink} stroke={paper} strokeWidth="6" />
      <path d="M74 168 128 176 134 202 92 206ZM226 168 172 176 166 202 208 206Z" fill={paper} />
      <path d="M100 178 118 182 118 198 104 198Z" fill={ink} />
      <path d="M200 178 182 182 182 198 196 198Z" fill={main} />
      <path d="M118 290 150 276 182 290 170 322 150 332 130 322Z" fill={paper} />
      <path d="M126 292 174 292 150 316Z" fill={ink} />
      <path d="M150 88 166 120 150 160 134 120Z" fill={paper} />
      <path d="M114 344 126 336 130 356ZM186 344 174 336 170 356Z" fill={paper} />
    </>
  ),
  owl: (
    <>
      <path d="M40 30 110 68 150 60 190 68 260 30 254 116 276 200 244 296 194 352 150 374 106 352 56 296 24 200 46 116Z" fill={ink} stroke={paper} strokeWidth="6" />
      <path d="M150 60 110 68 40 30 46 116 24 200 56 296 106 352 150 374Z" fill={paper} />
      <path d="M150 196 92 116 36 150 34 214 84 252 132 236ZM150 196 208 116 264 150 266 214 216 252 168 236Z" fill={main} />
      <circle cx="88" cy="186" r="36" fill={ink} />
      <circle cx="212" cy="186" r="36" fill={paper} />
      <circle cx="94" cy="186" r="18" fill={paper} />
      <circle cx="206" cy="186" r="18" fill={ink} />
      <path d="M150 196 172 244 150 296 128 244Z" fill={paper} stroke={ink} strokeWidth="6" />
      <path d="M96 286 112 300 128 290 126 314 108 318ZM204 286 188 300 172 290 174 314 192 318Z" fill={main} />
    </>
  ),
} as const;

export type MaskName = keyof typeof faces;
export const maskNames = Object.keys(faces) as MaskName[];

/** Five animal masks for the crew. Original art, so use them anywhere. */
export function Mask({ name, ...rest }: { name: MaskName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 300 400" aria-hidden="true" {...rest}>
      {faces[name]}
    </svg>
  );
}
