/** Page numbers to show, with null where some are skipped. Always keeps the first, last and current. */
export function pageWindow(page: number, count: number): (number | null)[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const start = Math.min(Math.max(page - 1, 2), count - 3);
  const middle = page <= 3 ? [2, 3, 4] : [start, start + 1, start + 2];
  return [1, ...(middle[0] > 2 ? [null] : []), ...middle, ...(middle[2] < count - 1 ? [null] : []), count];
}
