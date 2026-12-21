/** Smallest round number (1, 2, 2.5 or 5 times a power of ten) that fits every value. */
export function niceMax(values: number[]): number {
  const top = Math.max(...values, 0);
  if (top === 0) return 1;
  const power = 10 ** Math.floor(Math.log10(top));
  return power * [1, 2, 2.5, 5, 10].find((step) => top <= step * power)!;
}
