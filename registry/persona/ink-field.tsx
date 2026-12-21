"use client";

import "./persona.css";
import "./ink-field.css";
import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "./cx";
import { useFrame } from "./use-frame";

export interface InkFieldProps {
  /** Sits on top of the ink. */
  children?: ReactNode;
  /** How much of the surface is ink, from 0 to 1. */
  amount?: number;
  /** Width of a halftone dot in pixels. */
  dot?: number;
  /** 1 is a slow drift. */
  speed?: number;
  /** Ink runs away from the pointer. */
  reactive?: boolean;
  className?: string;
}

/** Wet ink creeping over the main colour, breaking into halftone at its edges. */
export function InkField({ children, amount = 0.5, dot = 11, speed = 1, reactive = true, className }: InkFieldProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const pointer = useRef({ x: -9, y: -9, push: 0, aim: 0 });

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    scene.current = start(node);
    // No WebGL: hide the canvas and let the dotted background show.
    node.hidden = !scene.current;
    const lost = (event: Event) => {
      event.preventDefault();
      scene.current = null;
    };
    const back = () => {
      scene.current = start(node);
    };
    node.addEventListener("webglcontextlost", lost);
    node.addEventListener("webglcontextrestored", back);
    return () => {
      node.removeEventListener("webglcontextlost", lost);
      node.removeEventListener("webglcontextrestored", back);
      scene.current = null;
    };
  }, []);

  useFrame(canvas, (time, delta) => {
    const node = canvas.current;
    const now = scene.current;
    if (!node || !now) return;
    const { gl, at } = now;
    const ratio = Math.min(devicePixelRatio, 2);
    const width = Math.round(node.clientWidth * ratio);
    const height = Math.round(node.clientHeight * ratio);
    if (node.width !== width || node.height !== height) {
      node.width = width;
      node.height = height;
    }
    // Themes can change at any time; checking a few times a second is plenty.
    if (!delta || time - now.painted > 0.2 || time < now.painted) {
      now.painted = time;
      const style = getComputedStyle(node);
      for (const [name, token] of [["tint", "main"], ["deep", "deep"], ["ink", "ink"]]) gl.uniform3fv(at(name), color(style.getPropertyValue(`--persona-${token}`)));
    }
    const mouse = pointer.current;
    mouse.push += (mouse.aim - mouse.push) * Math.min(1, delta * 5);
    gl.viewport(0, 0, width, height);
    gl.uniform2f(at("size"), width, height);
    gl.uniform2f(at("mouse"), mouse.x * ratio, height - mouse.y * ratio);
    gl.uniform1f(at("push"), mouse.push);
    gl.uniform1f(at("time"), time * speed);
    gl.uniform1f(at("amount"), amount);
    gl.uniform1f(at("pitch"), dot * ratio);
    gl.uniform1f(at("ratio"), ratio);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  });

  return (
    <div
      className={cx("persona-ink", className)}
      onPointerMove={(event) => {
        if (!reactive) return;
        const box = event.currentTarget.getBoundingClientRect();
        Object.assign(pointer.current, { x: event.clientX - box.left, y: event.clientY - box.top, aim: 1 });
      }}
      onPointerLeave={() => {
        pointer.current.aim = 0;
      }}
    >
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </div>
  );
}

interface Scene {
  gl: WebGLRenderingContext;
  at: (name: string) => WebGLUniformLocation | null;
  painted: number;
}

function start(canvas: HTMLCanvasElement): Scene | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  const program = gl?.createProgram();
  // Without WebGL the dotted CSS background underneath shows instead.
  if (!gl || !program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, "attribute vec2 spot; void main() { gl_Position = vec4(spot, 0.0, 1.0); }"],
    [gl.FRAGMENT_SHADER, INK],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("InkField:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const spot = gl.getAttribLocation(program, "spot");
  gl.enableVertexAttribArray(spot);
  gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);
  const found = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!found.has(name)) found.set(name, gl.getUniformLocation(program, name));
    return found.get(name) ?? null;
  };
  return { gl, at, painted: -1 };
}

let swatch: CanvasRenderingContext2D | null = null;

/** Any CSS colour as three numbers from 0 to 1. */
function color(css: string): [number, number, number] {
  swatch ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!swatch) return [0, 0, 0];
  swatch.fillStyle = css;
  swatch.fillRect(0, 0, 1, 1);
  const [r, g, b] = swatch.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

const INK = `
precision highp float;
uniform vec2 size, mouse;
uniform float time, amount, pitch, ratio, push;
uniform vec3 tint, deep, ink;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += q.x * (q.y + 33.33) + q.y * (q.z + 33.33) + q.z * (q.x + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 cell = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(cell), hash(cell + vec2(1, 0)), f.x), mix(hash(cell + vec2(0, 1)), hash(cell + 1.0), f.x), f.y);
}

float cloud(vec2 p) {
  float sum = 0.0, part = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += part * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3;
    part *= 0.5;
  }
  return sum;
}

/* How inky a place is. The noise is fed through itself, so it folds like liquid. */
float depth(vec2 at) {
  vec2 p = at / (340.0 * ratio);
  p = mat2(0.94, 0.34, -0.34, 0.94) * p * vec2(0.75, 1.35);
  vec2 bend = vec2(cloud(p + time * 0.05), cloud(p + vec2(5.2, 1.3) - time * 0.04));
  float value = cloud(p + bend * 2.4 + vec2(time * 0.06, 0));
  float away = length(at - mouse) / (170.0 * ratio);
  return (value - 0.5) * 2.6 + amount - 0.5 - push * 0.75 * exp(-away * away);
}

/* A page of dots at an angle. Each one is sized by the ink under its centre. */
float dots(float turn, float grow, float lift) {
  mat2 spin = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
  vec2 p = spin * gl_FragCoord.xy;
  vec2 cell = (floor(p / pitch) + 0.5) * pitch;
  float want = smoothstep(-0.34, 0.12, depth(cell * spin) + lift);
  float radius = pitch * grow * want;
  return smoothstep(0.75 * ratio, -0.75 * ratio, length(p - cell) - radius) * step(0.04, want);
}

void main() {
  float here = depth(gl_FragCoord.xy);
  vec3 paint = mix(tint, deep, dots(0.35, 0.6, 0.3) * 0.8);
  paint = mix(paint, ink, dots(0.35, 0.74, 0.0));
  gl_FragColor = vec4(mix(paint, ink, smoothstep(0.1, 0.14, here)), 1.0);
}
`;
