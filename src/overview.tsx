import { useState, type ReactNode } from "react";
import { Button } from "@/components/persona/button";
import { ChatLog } from "@/components/persona/chat-log";
import { Checkbox } from "@/components/persona/checkbox";
import { Countdown } from "@/components/persona/countdown";
import { CutIn } from "@/components/persona/cut-in";
import { Finisher } from "@/components/persona/finisher";
import { InkField } from "@/components/persona/ink-field";
import { LineChart } from "@/components/persona/line-chart";
import { Meter } from "@/components/persona/meter";
import { Progress } from "@/components/persona/progress";
import { RansomText } from "@/components/persona/ransom-text";
import { SegmentedControl } from "@/components/persona/segmented-control";
import { StatStar } from "@/components/persona/stat-star";
import { Switch } from "@/components/persona/switch";
import { ScrollVelocity } from "./bits/scroll-velocity";
import ArcanaDemo from "./demos/arcana-card";
import ComboDemo from "./demos/combo-counter";
import WheelDemo from "./demos/command-wheel";
import DayRollDemo from "./demos/day-roll";
import RosterDemo from "./demos/roster";
import RouteDemo from "./demos/route-map";
import TurntableDemo from "./demos/turntable";
import VerdictDemo from "./demos/verdict";
import { Boundary } from "./boundary";
import { catalog } from "./catalog";

const plans = [
  { value: "low", label: "Lie low" },
  { value: "case", label: "Case it" },
  { value: "go", label: "Break in" },
];

const jobs = ["Cut the cameras", "Copy the keycard", "Feed Biscuit"];

/** One cell of the wall: a name tag that links to the docs, then the thing itself. */
function Cell({
  id,
  span,
  flush,
  children,
}: {
  id: string;
  span: number;
  flush?: boolean;
  children: ReactNode;
}) {
  const entry = catalog.find((item) => item.id === id)!;
  return (
    <figure className="cell" style={{ gridColumn: `span ${span}` }}>
      <figcaption>
        <small>{entry.number}</small>
        <a href={`#/components/${id}`}>{entry.title}</a>
      </figcaption>
      <div className="cell__body" data-flush={flush || undefined}>
        <Boundary>{children}</Boundary>
      </div>
    </figure>
  );
}

export function Overview() {
  const [plan, setPlan] = useState("go");
  const [scene, setScene] = useState<"cut-in" | "finisher">();
  const [alarm, setAlarm] = useState(true);
  const [done, setDone] = useState([0]);

  return (
    <main className="overview">
      <InkField className="hero" amount={0.42}>
        <RansomText as="h1" animate seed={23}>
          Persona UI
        </RansomText>
        <p>
          {catalog.length} React components for menus, showdowns and loud
          announcements. Copy them in and make them yours.
        </p>
        <div className="row">
          <a className="cta" href="#/components">
            Browse components
          </a>
          <a className="cta cta--paper" href="#/docs">
            Install
          </a>
          <button
            type="button"
            className="cta cta--main"
            onClick={() => setScene("cut-in")}
          >
            All-out ambush
          </button>
        </div>
      </InkField>

      <div className="tape">
        <ScrollVelocity className="tape__strip">
          {catalog.length} components <b>✦</b> three themes <b>✦</b> copy, paste, make it yours <b>✦</b> keyboard and screen reader ready <b>✦</b>{" "}
        </ScrollVelocity>
        <ScrollVelocity className="tape__strip tape__strip--back" velocity={-45}>
          React 19 <b>✦</b> no other libraries <b>✦</b> reduced motion respected <b>✦</b> original art <b>✦</b>{" "}
        </ScrollVelocity>
      </div>

      <div className="grid">
        <Cell id="route-map" span={7} flush>
          <RouteDemo />
        </Cell>
        <Cell id="command-wheel" span={5} flush>
          <WheelDemo />
        </Cell>
        <Cell id="roster" span={8} flush>
          <RosterDemo />
        </Cell>
        <Cell id="combo-counter" span={4}>
          <ComboDemo />
        </Cell>
        <Cell id="countdown" span={5}>
          <div className="stack">
            <Countdown seconds={754} label="Until the vault opens" />
            <Progress label="Drilling" value={63} />
            <Meter label="Smoke bombs" value={7} />
            <SegmentedControl
              aria-label="Tonight's plan"
              value={plan}
              onValueChange={setPlan}
              options={plans}
            />
            <Switch label="Alarm" checked={alarm} onCheckedChange={setAlarm} />
            {jobs.map((job, i) => (
              <Checkbox
                key={job}
                label={job}
                checked={done.includes(i)}
                onChange={() =>
                  setDone(
                    done.includes(i)
                      ? done.filter((n) => n !== i)
                      : [...done, i],
                  )
                }
              />
            ))}
          </div>
        </Cell>
        <Cell id="turntable" span={7} flush>
          <TurntableDemo />
        </Cell>
        <Cell id="arcana-card" span={7} flush>
          <ArcanaDemo />
        </Cell>
        <Cell id="chat-log" span={5}>
          <ChatLog
            messages={[
              {
                from: "Wren",
                text: "I'm on the roof. Why is there a dog on the roof?",
              },
              { from: "Me", text: "Do NOT pet the dog.", mine: true },
              { from: "Wren", text: "His name is Biscuit." },
              { from: "Me", text: "We're keeping him.", mine: true },
            ]}
          />
        </Cell>
        <Cell id="stat-star" span={5}>
          <StatStar
            className="center"
            stats={[
              { label: "Nerve", value: 5 },
              { label: "Wit", value: 3 },
              { label: "Speed", value: 5 },
              { label: "Focus", value: 2 },
              { label: "Luck", value: 4 },
            ]}
          />
        </Cell>
        <Cell id="verdict" span={7} flush>
          <VerdictDemo />
        </Cell>
        <Cell id="day-roll" span={7} flush>
          <DayRollDemo />
        </Cell>
        <Cell id="line-chart" span={5}>
          <LineChart
            title="Guards awake, by hour"
            highlight="2am"
            data={[
              { label: "10pm", value: 14 },
              { label: "11pm", value: 13 },
              { label: "12am", value: 9 },
              { label: "1am", value: 6 },
              { label: "2am", value: 2 },
              { label: "3am", value: 7 },
              { label: "4am", value: 12 },
            ]}
          />
        </Cell>
      </div>

      <div className="outro">
        <Button onClick={() => (location.hash = "/components")}>
          See all {catalog.length}
        </Button>
      </div>

      <CutIn
        open={scene === "cut-in"}
        label="Ambush"
        onDone={() => setScene("finisher")}
      />
      <Finisher
        open={scene === "finisher"}
        title="Clean getaway"
        onDone={() => setScene(undefined)}
      />
    </main>
  );
}
