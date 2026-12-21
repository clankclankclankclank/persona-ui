/** Where an arrow, Home or End key moves in a list; undefined for any other key. */
export function nextIndex(key: string, current: number, count: number, axis: "vertical" | "horizontal" = "vertical"): number | undefined {
  if (count === 0) return undefined;
  const [back, forward] = axis === "vertical" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
  if (key === forward) return (current + 1) % count;
  if (key === back) return (current - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return undefined;
}
