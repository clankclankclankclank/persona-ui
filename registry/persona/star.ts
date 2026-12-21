const RADIUS = 36;

/** Star outline as [x, y] percentages: a tip per value, with a valley after each tip. */
export function starPoints(values: number[], max: number, grow = 0): [number, number][] {
  const step = Math.PI / values.length;
  const reach = values.map((v) => 5 + (RADIUS - 5) * (Math.min(Math.max(v, 0), max) / max));
  const at = (radius: number, turn: number): [number, number] => {
    const angle = turn * step - Math.PI / 2;
    return [round(50 + radius * Math.cos(angle)), round(50 + radius * Math.sin(angle))];
  };
  return reach.flatMap((r, i) => {
    const valley = Math.min(r, reach[(i + 1) % reach.length]) * 0.52;
    // Tips are sharper than valleys, so they need more growth to keep an even rim.
    return [at(r + grow * 2, i * 2), at(valley + grow, i * 2 + 1)];
  });
}

export const starClip = (values: number[], max: number, grow = 0) =>
  `polygon(${starPoints(values, max, grow).map(([x, y]) => `${x}% ${y}%`).join(", ")})`;

const round = (n: number) => Math.round(n * 100) / 100;
