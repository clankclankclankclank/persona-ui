"use client";

import "./persona.css";
import "./route-map.css";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { cx } from "./cx";
import { Magpie } from "./magpie";
import { findRoute, tracePath, type Stop } from "./route";
import { useFrame, useStill } from "./use-frame";

export interface Station extends Stop {
  /** Printed on the station's tag and the card. */
  label: string;
  /** One line about the place, shown when it's picked. */
  note?: string;
  /** Which side the name sits on. */
  side?: "left" | "right";
}

export interface Line {
  /** Any unique name. */
  id: string;
  /** Shown on the card for stations on this line. */
  label: string;
  /** Station ids in order. */
  stops: string[];
  /** Main for the line you care about, paper or ink for the rest. */
  tone?: "main" | "paper" | "deep";
}

export interface RouteMapProps {
  /** Stations on a 1000 by 620 grid. */
  stations: Station[];
  /** Each line runs through its stops in order. Trains run along all of them. */
  lines: Line[];
  /** Where the marker is. It travels when this changes. */
  value: string;
  /** Called when a station is picked. */
  onValueChange: (id: string) => void;
  /** Milliseconds the marker spends between two stations. */
  pace?: number;
  "aria-label": string;
  className?: string;
}

const tones = { main: "var(--persona-main)", paper: "var(--persona-paper)", deep: "#777" };

export function RouteMap({ stations, lines, value, onValueChange, pace = 380, className, "aria-label": label }: RouteMapProps) {
  const frame = useRef<HTMLDivElement>(null);
  const token = useRef<SVGGElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const trains = useRef<(SVGPathElement | null)[]>([]);
  const tracks = useRef<(SVGPathElement | null)[]>([]);
  const travelled = useRef(1);
  const still = useStill();

  const stops = useMemo(() => new Map(stations.map((station) => [station.id, station])), [stations]);
  const order = useMemo(() => lines.map((line) => line.stops), [lines]);

  // Where the trip started. Changing the value starts a trip from the last one.
  const [trip, setTrip] = useState({ from: value, to: value });
  if (trip.to !== value) setTrip({ from: trip.to, to: value });
  const route = findRoute(order, trip.from, trip.to);
  const path = tracePath(stops, order, route.length ? route : [value]);
  const here = stops.get(value);
  const served = lines.filter((line) => line.stops.includes(value));

  useEffect(() => {
    travelled.current = still ? 1 : 0;
  }, [path, still]);

  useFrame(frame, (time, delta) => {
    trains.current.forEach((train, i) => {
      const track = tracks.current[i];
      if (!train || !track) return;
      const length = track.getTotalLength();
      // Out and back, each line at its own pace.
      const lap = (time * (52 + i * 11) + i * 240) % (length * 2);
      const at = lap > length ? length * 2 - lap : lap;
      const point = track.getPointAtLength(at);
      const ahead = track.getPointAtLength(Math.min(at + 2, length));
      const back = track.getPointAtLength(Math.max(at - 2, 0));
      train.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${(Math.atan2(ahead.y - back.y, ahead.x - back.x) * 180) / Math.PI})`);
    });

    const way = trail.current;
    if (!way || !token.current) return;
    travelled.current = Math.min(1, travelled.current + (delta * 1000) / (pace * Math.max(1, route.length - 1)));
    const t = travelled.current;
    const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
    const length = way.getTotalLength();
    const point = way.getPointAtLength(length * eased);
    const hop = t < 1 ? Math.abs(Math.sin(t * Math.PI * Math.max(1, route.length - 1))) * 16 : Math.sin(time * 3) * 3 + 3;
    token.current.setAttribute("transform", `translate(${point.x} ${point.y - hop})`);
    way.style.strokeDasharray = `${length}`;
    way.style.strokeDashoffset = `${length * (1 - eased)}`;
  });

  return (
    <div ref={frame} className={cx("persona-route", className)}>
      <div className="persona-route__tilt" style={{ "--x": `${(500 - (here?.x ?? 500)) * 0.028}%`, "--y": `${(310 - (here?.y ?? 310)) * 0.045}%` } as CSSProperties}>
        <svg viewBox="0 0 1000 620" role="group" aria-label={label}>
          <defs>
            <pattern id="persona-route-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="var(--persona-paper)" strokeWidth="1" opacity="0.13" />
              <path d="M17 20H23M20 17V23" stroke="var(--persona-main)" strokeWidth="1.5" opacity="0.8" />
            </pattern>
          </defs>
          <rect x="-600" y="-500" width="2200" height="1620" fill="url(#persona-route-grid)" />

          {city.map((street, i) => (
            <g key={i} stroke="var(--persona-paper)" strokeOpacity="0.25">
              <path d={street.walls} fill="var(--persona-ink)" />
              <path d={street.roofs} fill="color-mix(in srgb, var(--persona-deep) 42%, var(--persona-ink))" />
            </g>
          ))}

          {lines.map((line, i) => {
            const d = tracePath(stops, order, line.stops);
            const start = stops.get(line.stops[0]);
            return (
              <g key={line.id} fill="none" strokeLinejoin="miter" strokeLinecap="square">
                <path d={d} stroke="var(--persona-ink)" strokeWidth="24" />
                <path
                  ref={(node) => {
                    tracks.current[i] = node;
                  }}
                  d={d}
                  stroke={tones[line.tone ?? "main"]}
                  strokeWidth="13"
                />
                <path d={d} stroke="var(--persona-ink)" strokeWidth="1.5" strokeDasharray="1 9" />
                <path
                  ref={(node) => {
                    trains.current[i] = node;
                  }}
                  d="M-26-9H18L30 0 18 9H-26Z"
                  fill="var(--persona-ink)"
                  stroke="var(--persona-paper)"
                  strokeWidth="3"
                />
                {start && (
                  <g transform={`translate(${start.x - 34} ${start.y - 30})`} className="persona-route__badge">
                    <path d="M-15-15 14-17 17 14-13 16Z" fill={tones[line.tone ?? "main"]} stroke="var(--persona-ink)" strokeWidth="4" />
                    <text textAnchor="middle" y="8" fill={line.tone === "paper" ? "var(--persona-ink)" : "var(--persona-on-main)"}>
                      {line.label[0]}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          <path d={path} fill="none" stroke="var(--persona-ink)" strokeWidth="22" opacity={route.length > 1 ? 0.55 : 0} />
          <path ref={trail} key={path} d={path} className="persona-route__trail" />

          {stations.map((station) => {
            const flip = station.side === "left" ? -1 : 1;
            const picked = station.id === value;
            const width = labelWidth(station.label);
            return (
              <g
                key={station.id}
                role="button"
                tabIndex={0}
                aria-pressed={picked}
                aria-label={station.label}
                className="persona-route__station"
                transform={`translate(${station.x} ${station.y})`}
                onClick={() => onValueChange(station.id)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter" && event.key !== " ") return;
                  event.preventDefault();
                  onValueChange(station.id);
                }}
              >
                <circle r="30" fill="transparent" />
                {picked && <path className="persona-route__burst" d={burst} />}
                <path className="persona-route__dot" d="M0-15 15 0 0 15-15 0Z" />
                <g transform={`translate(${flip * 24} 0) rotate(-4)`} className="persona-route__name">
                  <path d={flip > 0 ? `M-4-14 ${width}-17 ${width - 6} 15 0 13Z` : `M4-14-${width}-17-${width - 6} 15 0 13Z`} />
                  <text x={flip * 10} y="7" textAnchor={flip > 0 ? "start" : "end"}>
                    {station.label}
                  </text>
                </g>
              </g>
            );
          })}

          <g ref={token} className="persona-route__token" transform={here && `translate(${here.x} ${here.y})`}>
            <path d="M0 0-13-20H13Z" />
            <path d="M-46-78 40-86 48-24-40-16Z" />
            <Magpie x="-40" y="-78" width="80" height="54" />
          </g>
        </svg>
      </div>

      <div className="persona-route__card" key={value} aria-live="polite">
        <div>
          {served.map((line) => (
            <b key={line.id} data-tone={line.tone ?? "main"}>
              {line.label}
            </b>
          ))}
          <span>{route.length > 1 ? `${route.length - 1} ${route.length === 2 ? "stop" : "stops"} from ${stops.get(trip.from)?.label}` : "You are here"}</span>
        </div>
        <strong>{here?.label}</strong>
        {here?.note && <p>{here.note}</p>}
      </div>
    </div>
  );
}

/** Anton capitals are all about as wide, except M and W. Close enough to size a label without measuring it. */
const labelWidth = (text: string) => 26 + [...text].reduce((sum, letter) => sum + (/[mw]/i.test(letter) ? 14.4 : /[i' .1]/i.test(letter) ? 5.2 : 9.7), 0);

/** Filler blocks behind the map. Sine-hashed so every render builds the same city. */
const city = (() => {
  const roll = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5453) % 1;
  // One street per row, so nearer streets cover the ones behind.
  return Array.from({ length: 26 }, (_, street) => {
    const row = street - 5;
    let walls = "";
    let roofs = "";
    for (let column = -9; column < 36; column++) {
      const n = row * 97 + column;
      if (roll(n) < 0.42) continue;
      const x = column * 40 + 5;
      const y = row * 40 + 5;
      const w = 30 + (roll(n + 0.3) > 0.8 ? 40 : 0);
      const lift = 4 + roll(n + 0.6) ** 4 * 46;
      walls += `M${x} ${y + 30}V${y + 30 - lift}H${x + w}V${y + 30}ZM${x + w} ${y + 30}V${y + 30 - lift}L${x + w + 5} ${y - lift}V${y}Z`;
      roofs += `M${x} ${y + 30 - lift}L${x + 5} ${y - lift}H${x + w + 5}L${x + w} ${y + 30 - lift}Z`;
    }
    return { walls, roofs };
  });
})();

const burst = `M${Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const radius = i % 2 ? 24 : 38 + (i % 3) * 5;
  return `${(Math.cos(angle) * radius).toFixed(1)} ${(Math.sin(angle) * radius).toFixed(1)}`;
}).join(" ")}Z`;
