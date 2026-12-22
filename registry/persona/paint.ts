export type Paint = Record<"main" | "deep" | "ink" | "paper", string>;

/** The theme's colours where this element sits. */
export function paints(node: Element): Paint {
  const style = getComputedStyle(node);
  const read = (name: string) => style.getPropertyValue(`--persona-${name}`).trim();
  return { main: read("main"), deep: read("deep"), ink: read("ink"), paper: read("paper") };
}

/** Matches the canvas to its box, in CSS pixels, and wipes it. Undefined while it has no size. */
export function sheet(canvas: HTMLCanvasElement | null) {
  const brush = canvas?.getContext("2d");
  if (!canvas || !brush) return;
  const { clientWidth: width, clientHeight: height } = canvas;
  if (!width || !height) return;
  const ratio = Math.min(devicePixelRatio, 2);
  const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)];
  if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h];
  brush.setTransform(ratio, 0, 0, ratio, 0, 0);
  brush.clearRect(0, 0, width, height);
  return { brush, width, height };
}

/** The same numbers every time for the same seed, from 0 to 1. */
export function dice(seed: number) {
  let state = (seed * 2654435761) >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}
