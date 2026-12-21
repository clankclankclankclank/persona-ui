import { useState, type ReactNode } from "react";
import { PersonaButton } from "../registry/persona/button";
import { CallingCard } from "../registry/persona/calling-card";
import { Finisher } from "../registry/persona/finisher";
import { RansomText } from "../registry/persona/ransom-text";
import { SlashMenu } from "../registry/persona/slash-menu";
import { SpeechBox } from "../registry/persona/speech-box";
import { StatStar } from "../registry/persona/stat-star";
import { wipe } from "../registry/persona/wipe";

export interface Demo {
  /** Also the registry name, after "persona-". */
  id: string;
  label: string;
  about: string;
  usage: string;
  live: (flipPage: () => void) => ReactNode;
}

export const demos: Demo[] = [
  {
    id: "ransom-text",
    label: "Ransom text",
    about: "Turns any string into cut-out letters. The same text and seed always cut the same way.",
    usage: `<RansomText as="h1" seed={4} animate>\n  Nobody saw us\n</RansomText>`,
    live: () => <RansomDemo />,
  },
  {
    id: "slash-menu",
    label: "Slash menu",
    about: "A list with a blade that cuts to the item you're on. Use the mouse or the arrow keys.",
    usage: `<SlashMenu\n  aria-label="Main menu"\n  items={[{ id: "start", label: "Start" }]}\n  value={current}\n  onSelect={setCurrent}\n/>`,
    live: () => <MenuDemo />,
  },
  {
    id: "button",
    label: "Button",
    about: "A torn slab that bares its spikes on hover and focus. Three tones.",
    usage: `<PersonaButton tone="red" onClick={go}>\n  Break in\n</PersonaButton>`,
    live: () => (
      <div className="row">
        <PersonaButton>Break in</PersonaButton>
        <PersonaButton tone="paper">Lie low</PersonaButton>
        <PersonaButton tone="ink">Vanish</PersonaButton>
        <PersonaButton disabled>Locked</PersonaButton>
      </div>
    ),
  },
  {
    id: "calling-card",
    label: "Calling card",
    about: "A dialog that gets thrown onto the table. Built on the native dialog element.",
    usage: `<CallingCard\n  open={open}\n  onClose={() => setOpen(false)}\n  title="You're next"\n>\n  We take it at midnight.\n</CallingCard>`,
    live: () => <CardDemo />,
  },
  {
    id: "speech-box",
    label: "Speech box",
    about: "Typed dialogue, one line at a time. Press once to skip the typing, again to move on.",
    usage: `<SpeechBox\n  speaker="Magpie"\n  lines={["Door's open.", "Go."]}\n  onEnd={close}\n/>`,
    live: () => <SpeechDemo />,
  },
  {
    id: "finisher",
    label: "Finisher",
    about: "A full-screen splash for the big moment: order placed, level cleared, build passed.",
    usage: `<Finisher\n  open={won}\n  title="Clean getaway"\n  onDone={() => setWon(false)}\n/>`,
    live: () => <FinisherDemo />,
  },
  {
    id: "stat-star",
    label: "Stat star",
    about: "A radar chart with teeth. It reshapes when the numbers change.",
    usage: `<StatStar\n  max={5}\n  stats={[\n    { label: "Nerve", value: 4 },\n    { label: "Wit", value: 3 },\n    { label: "Luck", value: 5 },\n  ]}\n/>`,
    live: () => <StarDemo />,
  },
  {
    id: "wipe",
    label: "Wipe",
    about: "Swaps the whole page behind a growing star. Wrap any state update in it.",
    usage: `wipe(() => setPage("vault"))`,
    live: (flipPage) => <PersonaButton onClick={() => wipe(flipPage)}>Flip this page</PersonaButton>,
  },
];

function RansomDemo() {
  const [text, setText] = useState("Nobody saw us");
  const [seed, setSeed] = useState(4);
  return (
    <div className="stack">
      <RansomText key={seed} animate seed={seed} className="ransom-live">
        {text}
      </RansomText>
      <div className="row">
        <label className="field">
          Your text
          <input value={text} maxLength={40} onChange={(event) => setText(event.target.value)} />
        </label>
        <PersonaButton onClick={() => setSeed(seed + 1)}>Cut again</PersonaButton>
      </div>
    </div>
  );
}

function MenuDemo() {
  const [picked, setPicked] = useState("vault");
  return (
    <SlashMenu
      aria-label="Example menu"
      className="menu-live"
      items={[
        { id: "vault", label: "Vault" },
        { id: "crew", label: "Crew" },
        { id: "blueprints", label: "Blueprints" },
        { id: "escape", label: "Escape" },
      ]}
      value={picked}
      onSelect={setPicked}
    />
  );
}

function CardDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PersonaButton onClick={() => setOpen(true)}>Send the card</PersonaButton>
      <CallingCard open={open} onClose={() => setOpen(false)} title="You're next" closeLabel="Understood">
        <p>Your prize leaves the building at midnight. Lock every door you like.</p>
      </CallingCard>
    </>
  );
}

function SpeechDemo() {
  const [run, setRun] = useState(0);
  return (
    <SpeechBox
      key={run}
      speaker="Magpie"
      lines={[
        "Guards change shift in two minutes. That's all the time we get.",
        "If it shines, it's ours. If it beeps, run.",
      ]}
      onEnd={() => setRun(run + 1)}
    />
  );
}

function FinisherDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PersonaButton onClick={() => setOpen(true)}>Finish the job</PersonaButton>
      <Finisher open={open} title="Clean getaway" onDone={() => setOpen(false)} />
    </>
  );
}

const roll = () => 1 + Math.floor(Math.random() * 5);

function StarDemo() {
  const [values, setValues] = useState([4, 2, 5, 3, 4]);
  const labels = ["Nerve", "Wit", "Speed", "Focus", "Luck"];
  return (
    <div className="stack stack--center">
      <StatStar stats={labels.map((label, i) => ({ label, value: values[i] }))} />
      <PersonaButton onClick={() => setValues(values.map(roll))}>Reroll</PersonaButton>
    </div>
  );
}
