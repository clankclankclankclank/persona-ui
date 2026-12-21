import { useState, type ReactNode } from "react";
import { AlertGauge } from "@/components/persona/alert-gauge";
import { Badge } from "@/components/persona/badge";
import { BarChart } from "@/components/persona/bar-chart";
import { Button } from "@/components/persona/button";
import { Card, type CardProps } from "@/components/persona/card";
import { ChatLog } from "@/components/persona/chat-log";
import { Checkbox } from "@/components/persona/checkbox";
import { Countdown } from "@/components/persona/countdown";
import { CutIn } from "@/components/persona/cut-in";
import { DateCard } from "@/components/persona/date-card";
import { Finisher } from "@/components/persona/finisher";
import { LineChart } from "@/components/persona/line-chart";
import { Magpie } from "@/components/persona/magpie";
import { Meter } from "@/components/persona/meter";
import { PartyBar } from "@/components/persona/party-bar";
import { Progress } from "@/components/persona/progress";
import { Rank } from "@/components/persona/rank";
import { RansomText } from "@/components/persona/ransom-text";
import { SegmentedControl } from "@/components/persona/segmented-control";
import { SlashMenu } from "@/components/persona/slash-menu";
import { SpeechBox } from "@/components/persona/speech-box";
import { StatStar } from "@/components/persona/stat-star";
import { StatTile } from "@/components/persona/stat-tile";
import { Switch } from "@/components/persona/switch";
import { Table } from "@/components/persona/table";
import { catalog } from "./catalog";

const plans = [
  { value: "low", label: "Lie low", heat: 8 },
  { value: "case", label: "Case it", heat: 34 },
  { value: "go", label: "Break in", heat: 72 },
  { value: "run", label: "Run", heat: 100 },
];

const rooms = [
  { id: "vault", label: "Vault" },
  { id: "gallery", label: "Gallery" },
  { id: "roof", label: "Roof" },
  { id: "diner", label: "Diner" },
];

const jobs = ["Cut the cameras", "Copy the keycard", "Feed Biscuit", "Swap the ruby"];

/** A card that links to the component it shows off. */
function Panel({ docs, span, children, ...rest }: CardProps & { docs: string; span: number; children: ReactNode }) {
  return (
    <Card
      {...rest}
      style={{ gridColumn: `span ${span}` }}
      action={
        <a className="docs-link" href={`#/components/${docs}`}>
          Docs<span className="persona-sr"> for {catalog.find((entry) => entry.id === docs)?.title}</span>
        </a>
      }
    >
      {children}
    </Card>
  );
}

export function Overview() {
  const [plan, setPlan] = useState("go");
  const [scene, setScene] = useState<"cut-in" | "finisher">();
  const [room, setRoom] = useState("vault");
  const [talk, setTalk] = useState(0);
  const [lights, setLights] = useState(false);
  const [alarm, setAlarm] = useState(true);
  const [done, setDone] = useState([0, 2]);
  const heat = plans.find((item) => item.value === plan)!.heat;

  return (
    <main className="overview">
      <section className="hero">
        <Magpie className="hero__bird" />
        <RansomText as="h1" animate seed={23}>
          Persona UI
        </RansomText>
        <p>{catalog.length} React components for menus, showdowns and loud announcements, in three themes. Copy them in and make them yours.</p>
        <div className="row">
          <a className="cta" href="#/components">
            Browse components
          </a>
          <a className="cta cta--paper" href="#/docs">
            Install
          </a>
        </div>
      </section>

      <div className="grid">
        <div className="persona-slab strip">
          <strong>Tonight's plan</strong>
          <SegmentedControl aria-label="Tonight's plan" value={plan} onValueChange={setPlan} options={plans} />
          <Button onClick={() => setScene("cut-in")}>All-out ambush</Button>
        </div>

        <Panel docs="countdown" title="Time lock" span={7}>
          <div className="lock">
            <Countdown className="lock__time" seconds={754} label="Until the vault opens" />
            <div className="stack">
              <Progress label="Drilling" value={63} />
              <Meter label="Smoke bombs" value={7} />
            </div>
          </div>
        </Panel>
        <div className="tiles">
          <StatTile label="Take so far" value="$2.4M" note="Up from $1.1M last job" />
          <StatTile tone="paper" label="Guards on duty" value="14" note="Two asleep" />
          <StatTile tone="paper" label="Exits" value="3" note="One has a dog" />
          <StatTile label="Bounty" value="$90K" note="Frankly, insulting" />
        </div>

        <Panel docs="party-bar" title="The crew" span={5}>
          <div className="stack">
            <PartyBar name="Magpie" hp={312} maxHp={340} sp={96} maxSp={180} />
            <PartyBar name="Wren" hp={140} maxHp={290} sp={210} maxSp={220} />
            <PartyBar name="Jay" hp={41} maxHp={410} sp={60} maxSp={90} />
          </div>
        </Panel>
        <Panel docs="line-chart" title="When to strike" span={7}>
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
        </Panel>

        <Panel docs="chat-log" title="Group chat" span={5}>
          <ChatLog
            messages={[
              { from: "Wren", text: "I'm on the roof. Why is there a dog on the roof?" },
              { from: "Jay", text: "Is it a big dog?" },
              { from: "Me", text: "Do NOT pet the dog.", mine: true },
              { from: "Wren", text: "His name is Biscuit." },
              { from: "Jay", text: "We're keeping him, right?" },
              { from: "Me", text: "Obviously.", mine: true },
            ]}
          />
        </Panel>
        <Panel docs="stat-star" title="Magpie's stats" span={4}>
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
        </Panel>
        <div className="today">
          <DateCard date={new Date(2026, 5, 24)} weather="rain" phase="Late night" />
          <Rank label="Wren" value={7} />
          <Rank label="Biscuit" value={10} />
        </div>

        <Panel docs="alert-gauge" title="Heat" span={4}>
          <div className="stack">
            <AlertGauge className="center" label="Security level" value={heat} />
            <Switch label="Gallery lights" checked={lights} onCheckedChange={setLights} />
            <Switch label="Alarm" checked={alarm} onCheckedChange={setAlarm} />
          </div>
        </Panel>
        <Panel docs="bar-chart" title="The haul" span={8}>
          <BarChart
            title="Haul by night, in thousands"
            highlight="Fri"
            format={(value) => `$${value}k`}
            data={[
              { label: "Mon", value: 120 },
              { label: "Tue", value: 80 },
              { label: "Wed", value: 210 },
              { label: "Thu", value: 160 },
              { label: "Fri", value: 430 },
              { label: "Sat", value: 310 },
            ]}
          />
        </Panel>

        <Panel docs="slash-menu" title="Go to" span={4}>
          <div className="rooms">
            <SlashMenu aria-label="Rooms" items={rooms} value={room} onSelect={setRoom} />
          </div>
        </Panel>
        <Panel docs="table" title="Loot" span={8}>
          <Table
            caption="Loot"
            columns={[
              { key: "item", label: "Item" },
              { key: "room", label: "Room" },
              { key: "value", label: "Value", align: "end" },
              { key: "status", label: "Status" },
            ]}
            rows={[
              { item: "Plum ruby", room: "Vault", value: "$1,900,000", status: <Badge tone="ink">Ours</Badge> },
              { item: "Gold mask", room: "East wing", value: "$420,000", status: <Badge tone="ink">Ours</Badge> },
              { item: "Tin crown", room: "Gallery", value: "$80,000", status: <Badge tone="ink">Ours</Badge> },
              { item: "Ugly vase", room: "Lobby", value: "$12", status: <Badge>Left it</Badge> },
            ]}
          />
        </Panel>

        <div className="talk">
          <SpeechBox
            key={talk}
            speaker="Magpie"
            lines={["Guards change shift in two minutes. That's all the time we get.", "If it shines, it's ours. If it beeps, run."]}
            onEnd={() => setTalk(talk + 1)}
          />
        </div>
        <Panel docs="checkbox" title="Before we go" span={5}>
          <div className="stack">
            {jobs.map((job, i) => (
              <Checkbox key={job} label={job} checked={done.includes(i)} onChange={() => setDone(done.includes(i) ? done.filter((n) => n !== i) : [...done, i])} />
            ))}
          </div>
        </Panel>
      </div>

      <CutIn open={scene === "cut-in"} label="Ambush" onDone={() => setScene("finisher")} />
      <Finisher open={scene === "finisher"} title="Clean getaway" onDone={() => setScene(undefined)} />
    </main>
  );
}
