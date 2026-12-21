import type { ReactNode } from "react";

const ink = "var(--persona-ink)";
const paper = "var(--persona-paper)";
const main = "var(--persona-main)";
const deep = "var(--persona-deep)";

/** Rays from a point, as one path. Covers a 200 by 300 card from anywhere inside it. */
function rays(x: number, y: number, count: number, wide = 0.5) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const next = angle + (Math.PI * 2 * wide) / count;
    const at = (turn: number) => `${(x + Math.cos(turn) * 420).toFixed(0)} ${(y + Math.sin(turn) * 420).toFixed(0)}`;
    return `M${x} ${y}L${at(angle)} ${at(next)}Z`;
  }).join("");
}

function star(x: number, y: number, tips: number, outer: number, inner: number, turn = 0) {
  const points = Array.from({ length: tips * 2 }, (_, i) => {
    const angle = (i / (tips * 2)) * Math.PI * 2 - Math.PI / 2 + turn;
    const radius = i % 2 ? inner : outer;
    return `${(x + Math.cos(angle) * radius).toFixed(1)} ${(y + Math.sin(angle) * radius).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

const pictures = {
  fool: (
    <>
      <path d={rays(100, 150, 16)} fill={main} />
      <path d="M100 70 60 24 26 60 10 124 34 112 44 150 156 150 166 112 190 124 174 60 140 24Z" fill={paper} />
      <path d="M100 70 60 24 26 60 10 124 34 112 44 150 100 150Z" fill={ink} stroke={paper} strokeWidth="4" />
      <path d={star(10, 132, 6, 15, 8)} fill={main} stroke={paper} strokeWidth="4" />
      <path d={star(190, 132, 6, 15, 8)} fill={main} stroke={ink} strokeWidth="4" />
      <path d="M40 146 160 146 154 214 100 276 46 214Z" fill={paper} />
      <path d="M100 146 160 146 154 214 100 276Z" fill={main} />
      <path d="M54 176 90 168 86 192 62 194Z" fill={ink} />
      <path d="M146 176 110 168 114 192 138 194Z" fill={paper} />
      <path d="M66 182 78 178 76 190 68 190ZM134 182 122 178 124 190 132 190Z" fill={main} />
      <path d="M62 222 100 236 100 252Z" fill={ink} />
      <path d="M138 222 100 236 100 252Z" fill={paper} />
      <path d="M72 200 78 200 75 220Z" fill={main} />
    </>
  ),
  magician: (
    <>
      <path d={rays(100, 116, 20)} fill={deep} />
      <path d="M40 42C62 12 88 24 100 42 112 60 138 72 160 42 138 12 112 24 100 42 88 60 62 72 40 42Z" fill="none" stroke={paper} strokeWidth="9" />
      <path d="M56 142 64 78 100 70 136 78 144 142Z" fill={ink} stroke={paper} strokeWidth="4" />
      <path d="M58 122 142 122 144 142 56 142Z" fill={main} />
      <path d="M22 146 178 134 172 156 28 164Z" fill={ink} stroke={paper} strokeWidth="4" />
      <path d="M62 162 138 156 130 206 100 232 70 206Z" fill={paper} />
      <path d="M68 176 96 174 90 192 74 192ZM132 172 104 174 110 192 126 190Z" fill={ink} />
      <path d="M84 208 118 204 104 216Z" fill={main} />
      <path d="M0 300 24 244 74 218 100 246 126 218 176 244 200 300Z" fill={ink} stroke={paper} strokeWidth="4" />
      <path d="M100 246 84 262 96 270 90 300 110 300 104 270 116 262Z" fill={main} />
      <path d="M150 268 186 96 194 98 162 272Z" fill={paper} />
      <path d={star(190, 90, 8, 26, 9)} fill={main} stroke={paper} strokeWidth="3" />
    </>
  ),
  lovers: (
    <>
      <path d="M0 0H200L0 300Z" fill={main} />
      <path d={rays(100, 40, 22, 0.4)} fill={deep} opacity="0.8" />
      <path d={star(100, 40, 12, 34, 17)} fill={paper} />
      <path d="M0 96 48 84 84 112 78 140 96 168 80 176 84 200 60 222 56 260 0 300Z" fill={ink} stroke={paper} strokeWidth="4" />
      <path d="M36 134 74 126 66 150 44 152Z" fill={paper} />
      <path d="M50 138 60 135 58 148 50 148Z" fill={main} />
      <path d="M200 96 152 84 116 112 122 140 104 168 120 176 116 200 140 222 144 260 200 300Z" fill={paper} stroke={ink} strokeWidth="4" />
      <path d="M164 134 126 126 134 150 156 152Z" fill={ink} />
      <path d="M150 138 140 135 142 148 150 148Z" fill={main} />
      <path d="M100 292 56 246 62 220 84 216 100 236 116 216 138 220 144 246Z" fill={main} stroke={paper} strokeWidth="5" />
      <path d="M100 236 90 250 106 258 96 272 100 292" fill="none" stroke={ink} strokeWidth="6" />
    </>
  ),
  tower: (
    <>
      <path d={rays(100, 60, 14)} fill={deep} />
      <path d="M0 262 40 240 90 252 140 236 200 258V300H0Z" fill={main} />
      <path d="M58 300 70 104 60 96 62 78 138 90 136 108 128 112 146 300Z" fill={paper} />
      <path d="M100 85 138 90 136 108 128 112 146 300 104 300Z" fill={ink} stroke={paper} strokeWidth="4" />
      <path d="M78 130 90 131 89 154 77 153ZM76 184 90 185 89 210 75 209ZM116 150 126 151 128 174 117 173ZM118 206 129 207 131 232 119 231Z" fill={main} />
      <path d="M52 70 40 34 60 44 72 18 90 44 112 26 118 56 140 50 132 80Z" fill={main} stroke={paper} strokeWidth="4" transform="rotate(-18 90 60)" />
      <path d="M190 0 128 74 154 78 96 156 122 158 82 236 172 134 146 130 200 58Z" fill={paper} stroke={ink} strokeWidth="5" />
      <path d="M20 130 34 118 40 138 26 146ZM168 180 184 172 186 192 172 194ZM30 190 40 186 42 200 32 202Z" fill={paper} />
      <path d="M22 168 30 176 40 172 34 184 40 196 28 190 18 196 22 184 12 176Z" fill={main} />
    </>
  ),
  star: (
    <>
      <path d={rays(100, 104, 24, 0.35)} fill={deep} />
      <path d={star(100, 104, 8, 98, 26)} fill={paper} />
      <path d={star(100, 104, 8, 70, 20, 0.39)} fill={main} stroke={ink} strokeWidth="4" />
      <path d={star(100, 104, 8, 34, 14)} fill={ink} />
      {[
        [26, 34],
        [174, 30],
        [16, 130],
        [186, 142],
        [44, 196],
        [160, 200],
      ].map(([x, y], i) => (
        <path key={i} d={star(x, y, 4, i % 2 ? 17 : 13, 4)} fill={paper} />
      ))}
      <path d="M0 232 34 220 66 234 100 218 136 234 168 220 200 232V300H0Z" fill={main} />
      <path d="M0 256 34 244 66 258 100 242 136 258 168 244 200 256V300H0Z" fill={ink} stroke={paper} strokeWidth="4" />
      <path d="M0 280 34 268 66 282 100 266 136 282 168 268 200 280V300H0Z" fill={paper} />
    </>
  ),
  moon: (
    <>
      <path d={rays(100, 100, 30, 0.4)} fill={deep} />
      <circle cx="100" cy="100" r="76" fill={paper} />
      <path d="M100 24A76 76 0 1 0 100 176C76 164 70 148 74 136L56 128 70 118 62 104 78 92C70 66 78 40 100 24Z" fill={main} />
      <path d="M92 84 124 78 116 96Z" fill={ink} />
      <path d="M0 176 22 170 24 150 48 146 52 172 58 300H0Z" fill={ink} stroke={paper} strokeWidth="4" />
      <path d="M200 176 178 170 176 150 152 146 148 172 142 300H200Z" fill={ink} stroke={paper} strokeWidth="4" />
      <path d="M22 196 34 195 34 214 22 214ZM166 195 178 196 178 214 166 214Z" fill={main} />
      <path d="M44 300 52 262 40 246 56 240 72 204 76 226 88 232 84 246 92 300Z" fill={paper} />
      <path d="M156 300 148 262 160 246 144 240 128 204 124 226 112 232 116 246 108 300Z" fill={main} stroke={paper} strokeWidth="3" />
      <path d="M100 196 105 210 100 222 95 210ZM70 184 74 194 70 202 66 194ZM130 184 134 194 130 202 126 194Z" fill={paper} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ArcanaName = keyof typeof pictures;

export const ARCANA: Record<ArcanaName, { numeral: string; title: string }> = {
  fool: { numeral: "0", title: "The Fool" },
  magician: { numeral: "I", title: "The Magician" },
  lovers: { numeral: "VI", title: "The Lovers" },
  tower: { numeral: "XVI", title: "The Tower" },
  star: { numeral: "XVII", title: "The Star" },
  moon: { numeral: "XVIII", title: "The Moon" },
};

/** Original cut-paper tarot pictures on a 200 by 300 grid. */
export function ArcanaArt({ name }: { name: ArcanaName }) {
  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 0H200V300H0Z" fill={ink} />
      {pictures[name]}
    </svg>
  );
}
