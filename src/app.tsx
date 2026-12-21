import "./app.css";
import { useEffect, useRef, useState } from "react";
import { PersonaButton } from "../registry/persona/button";
import { Magpie } from "../registry/persona/magpie";
import { RansomText } from "../registry/persona/ransom-text";
import { SlashMenu } from "../registry/persona/slash-menu";
import { demos } from "./demos";

const REGISTRY = "https://clankclankclankclank.github.io/persona-ui/r";

const fromHash = () => demos.find((d) => d.id === location.hash.slice(1)) ?? demos[0];

export function App() {
  const [demo, setDemo] = useState(fromHash);
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState("");
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    const onHash = () => {
      setDemo(fromHash());
      // On small screens the stage sits below the menu.
      if (matchMedia("(max-width: 62rem)").matches) requestAnimationFrame(() => stage.current?.scrollIntoView());
    };
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  const command = `npx shadcn@latest add ${REGISTRY}/persona-${demo.id}.json`;

  return (
    <div className="page" data-flipped={flipped || undefined}>
      <header>
        <RansomText as="h1" animate seed={23} className="logo">
          Persona UI
        </RansomText>
        <p>React components with a criminal record. Copy one in and it's yours.</p>
      </header>

      <nav>
        <SlashMenu
          aria-label="Components"
          items={demos}
          value={demo.id}
          onSelect={(id) => {
            location.hash = id;
          }}
        />
      </nav>

      <main key={demo.id} ref={stage}>
        <Magpie className="stage-bird" />
        <h2>{demo.label}</h2>
        <p className="about">{demo.about}</p>
        <div className="live">{demo.live(() => setFlipped((f) => !f))}</div>
        <div className="install">
          <pre tabIndex={0} aria-label="Usage">
            <code>{demo.usage}</code>
          </pre>
          <code className="command">{command}</code>
          <PersonaButton
            tone="paper"
            onClick={async () => {
              await navigator.clipboard.writeText(command);
              setCopied(demo.id);
            }}
          >
            {copied === demo.id ? "Copied" : "Copy install command"}
          </PersonaButton>
        </div>
      </main>
    </div>
  );
}
