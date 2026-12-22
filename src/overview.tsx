import { useState, type ReactNode } from "react";
import { Button } from "@/components/persona/button";
import { Checkbox } from "@/components/persona/checkbox";
import { Countdown } from "@/components/persona/countdown";
import { CutIn } from "@/components/persona/cut-in";
import { Finisher } from "@/components/persona/finisher";
import { InkField } from "@/components/persona/ink-field";
import { Mask, maskNames } from "@/components/persona/masks";
import { Progress } from "@/components/persona/progress";
import { Rank } from "@/components/persona/rank";
import { RansomText } from "@/components/persona/ransom-text";
import { SegmentedControl } from "@/components/persona/segmented-control";
import { StatStar } from "@/components/persona/stat-star";
import { Switch } from "@/components/persona/switch";
import { ScrollVelocity } from "./bits/scroll-velocity";
import ArcanaDemo from "./demos/arcana-card";
import BarChartDemo from "./demos/bar-chart";
import BrokenGlassDemo from "./demos/broken-glass";
import ChatLogDemo from "./demos/chat-log";
import ComboDemo from "./demos/combo-counter";
import WheelDemo from "./demos/command-wheel";
import DayRollDemo from "./demos/day-roll";
import DossierDemo from "./demos/dossier";
import EvidenceBoardDemo from "./demos/evidence-board";
import FlashlightDemo from "./demos/flashlight";
import LineChartDemo from "./demos/line-chart";
import PauseMenuDemo from "./demos/pause-menu";
import ReplyChoicesDemo from "./demos/reply-choices";
import ResultsDemo from "./demos/results";
import RosterDemo from "./demos/roster";
import RouteDemo from "./demos/route-map";
import SafeDialDemo from "./demos/safe-dial";
import SaveSlotsDemo from "./demos/save-slots";
import ShopDemo from "./demos/shop-counter";
import ShoutDemo from "./demos/shout";
import TurntableDemo from "./demos/turntable";
import VerdictDemo from "./demos/verdict";
import { Boundary } from "./boundary";
import { catalog } from "./catalog";
import { go } from "./route";

const plans = [
  { value: "low", label: "Lie low" },
  { value: "case", label: "Case it" },
  { value: "go", label: "Break in" },
];

const jobs = ["Cut the cameras", "Copy the keycard", "Feed Biscuit"];

/** One panel of the wall: its name, which links to the docs, and the thing itself, filling the space. */
function Cell({ id, span, children }: { id: string; span: number; children: ReactNode }) {
  const entry = catalog.find((item) => item.id === id)!;
  return (
    <figure className="cell" style={{ gridColumn: `span ${span}` }}>
      <figcaption>
        <a href={`/components/${id}`}>{entry.title}</a>
      </figcaption>
      <div className="cell__body">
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
      <InkField className="hero" amount={0.42} reactive={false}>
        <Mask name="fox" className="hero__mask" />
        <Mask name="magpie" className="hero__mask" />
        <RansomText as="h1" animate seed={23}>
          Persona UI
        </RansomText>
        <p>
          {catalog.length} React components for menus, showdowns and loud
          announcements. Copy them in and make them yours.
        </p>
        <div className="row">
          <a className="cta" href="/components">
            Browse components
          </a>
          <a className="cta cta--paper" href="/docs">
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
          {[...maskNames, ...maskNames].map((name, i) => (
            <i key={i} className="tape__eyes">
              <Mask name={name} />
            </i>
          ))}
        </ScrollVelocity>
        <ScrollVelocity className="tape__strip tape__strip--back" velocity={-45}>
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} className="tape__star" />
          ))}
        </ScrollVelocity>
      </div>

      <div className="grid">
        <Cell id="pause-menu" span={8}>
          <PauseMenuDemo />
        </Cell>
        <Cell id="chat-log" span={4}>
          <ChatLogDemo />
        </Cell>
        <Cell id="evidence-board" span={7}>
          <EvidenceBoardDemo />
        </Cell>
        <Cell id="safe-dial" span={5}>
          <SafeDialDemo />
        </Cell>
        <Cell id="results" span={7}>
          <ResultsDemo />
        </Cell>
        <Cell id="line-chart" span={5}>
          <LineChartDemo />
        </Cell>
        <Cell id="roster" span={8}>
          <RosterDemo />
        </Cell>
        <Cell id="combo-counter" span={4}>
          <ComboDemo />
        </Cell>
        <Cell id="shout" span={4}>
          <ShoutDemo />
        </Cell>
        <Cell id="broken-glass" span={8}>
          <BrokenGlassDemo />
        </Cell>
        <Cell id="command-wheel" span={5}>
          <WheelDemo />
        </Cell>
        <Cell id="route-map" span={7}>
          <RouteDemo />
        </Cell>
        <Cell id="dossier" span={7}>
          <DossierDemo />
        </Cell>
        <Cell id="countdown" span={5}>
          <div className="board">
            <Countdown seconds={754} label="Until the vault opens" />
            <Progress label="Drilling" value={63} />
            <Progress label="Smoke bombs" steps value={7} max={10} />
            <SegmentedControl aria-label="Tonight's plan" value={plan} onValueChange={setPlan} options={plans} />
            <Switch label="Alarm" checked={alarm} onCheckedChange={setAlarm} />
            <div>
              {jobs.map((job, i) => (
                <Checkbox key={job} label={job} checked={done.includes(i)} onChange={() => setDone(done.includes(i) ? done.filter((n) => n !== i) : [...done, i])} />
              ))}
            </div>
          </div>
        </Cell>
        <Cell id="reply-choices" span={7}>
          <ReplyChoicesDemo />
        </Cell>
        <Cell id="flashlight" span={5}>
          <FlashlightDemo />
        </Cell>
        <Cell id="arcana-card" span={7}>
          <ArcanaDemo />
        </Cell>
        <Cell id="bar-chart" span={5}>
          <BarChartDemo />
        </Cell>
        <Cell id="shop-counter" span={8}>
          <ShopDemo />
        </Cell>
        <Cell id="stat-star" span={4}>
          <div className="board board--center">
            <StatStar
              stats={[
                { label: "Nerve", value: 5 },
                { label: "Wit", value: 3 },
                { label: "Speed", value: 5 },
                { label: "Focus", value: 2 },
                { label: "Luck", value: 4 },
              ]}
            />
            <Rank label="Clock, the lookout" value={6} />
          </div>
        </Cell>
        <Cell id="day-roll" span={6}>
          <DayRollDemo />
        </Cell>
        <Cell id="turntable" span={6}>
          <TurntableDemo />
        </Cell>
        <Cell id="save-slots" span={5}>
          <SaveSlotsDemo />
        </Cell>
        <Cell id="verdict" span={7}>
          <VerdictDemo />
        </Cell>
      </div>

      <div className="outro">
        <Button onClick={() => go("/components")}>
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
