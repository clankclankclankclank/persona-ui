export interface Stop {
  id: string;
  x: number;
  y: number;
}

type Point = [number, number];

/** Two stops joined the way transit maps do it: a diagonal, then a straight run. */
export function elbow(from: Stop, to: Stop): Point[] {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const slant = Math.min(Math.abs(dx), Math.abs(dy));
  const bend: Point = [from.x + Math.sign(dx) * slant, from.y + Math.sign(dy) * slant];
  return [[from.x, from.y], bend, [to.x, to.y]];
}

/** Fewest stops between two stations, both included. Empty if there's no way through. */
export function findRoute(lines: string[][], from: string, to: string): string[] {
  const came = new Map<string, string | undefined>([[from, undefined]]);
  const queue = [from];
  for (const here of queue) {
    if (here === to) break;
    for (const stops of lines) {
      stops.forEach((stop, i) => {
        if (stop !== here) return;
        for (const next of [stops[i - 1], stops[i + 1]]) {
          if (next === undefined || came.has(next)) continue;
          came.set(next, here);
          queue.push(next);
        }
      });
    }
  }
  if (!came.has(to)) return [];
  const route: string[] = [];
  for (let at: string | undefined = to; at !== undefined; at = came.get(at)) route.unshift(at);
  return route;
}

/** Path data through a list of stations, bending the same way in both directions. */
export function tracePath(stops: Map<string, Stop>, lines: string[][], ids: string[]): string {
  const points: Point[] = [];
  ids.slice(1).forEach((id, i) => {
    const from = stops.get(ids[i]);
    const to = stops.get(id);
    if (!from || !to) return;
    const forward = lines.some((line) => line.some((stop, n) => stop === from.id && line[n + 1] === to.id));
    points.push(...(forward ? elbow(from, to) : elbow(to, from).reverse()));
  });
  if (!points.length) {
    const only = stops.get(ids[0]);
    if (only) points.push([only.x, only.y]);
  }
  return points.length ? `M${points.map((point) => point.join(" ")).join("L")}` : "";
}
