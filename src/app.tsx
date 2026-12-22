import {PersonaProvider} from "@/components/persona/sound";
import "./app.css";
import { useEffect, useState } from "react";
import { RansomText } from "@/components/persona/ransom-text";
import { SegmentedControl } from "@/components/persona/segmented-control";
import { Toaster } from "@/components/persona/toast";
import { wipe } from "@/components/persona/wipe";
import { ClickSpark } from "./bits/click-spark";
import { BlocksPage } from "./blocks-page";
import { catalog } from "./catalog";
import { ComponentPage, IndexPage } from "./components-pages";
import { DocsPage } from "./docs-page";
import { Overview } from "./overview";
import { Search } from "./search";

const themes = ["red", "blue", "yellow"];
const readRoute = () => location.hash.replace(/^#\/?/, "").split("/");

function readTheme() {
  const saved = localStorage.getItem("persona-theme") ?? "";
  return themes.includes(saved) ? saved : "red";
}

export function App() {
  const [[section, id], setRoute] = useState(readRoute);
  const [sound,toggleSound]=useState(false);
  const [theme, setTheme] = useState(readTheme);
  const entry = section === "components" ? catalog.find((item) => item.id === id) : undefined;

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute());
      scrollTo(0, 0);
    };
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = entry ? `${entry.title} · Persona UI` : "Persona UI";
  }, [entry]);

  document.documentElement.dataset.personaTheme = theme;

  return (
    <PersonaProvider sound={sound}>
      <header className="bar">
        <a href="#/" className="bar__logo">
          <RansomText seed={23}>Persona UI</RansomText>
        </a>
        <nav aria-label="Site">
          <a href="#/" aria-current={!section ? "page" : undefined}>
            Overview
          </a>
          <a href="#/components" aria-current={section === "components" ? "page" : undefined}>
            Components
          </a>
          <a href="#/blocks" aria-current={section === "blocks" ? "page" : undefined}>
            Blocks
          </a>
          <a href="#/docs" aria-current={section === "docs" ? "page" : undefined}>
            Docs
          </a>
        </nav>
        <button className="bar-sound" type="button" aria-pressed={sound} onClick={()=>toggleSound(!sound)}>Sound {sound?"on":"off"}</button>
        <Search />
        <SegmentedControl
          aria-label="Theme"
          value={theme}
          options={themes.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }))}
          onValueChange={(next) => {
            localStorage.setItem("persona-theme", next);
            void wipe(() => setTheme(next));
          }}
        />
      </header>
      {entry ? <ComponentPage key={entry.id} entry={entry} /> : section === "components" ? <IndexPage /> : section === "docs" ? <DocsPage /> : section === "blocks" ? <BlocksPage /> : <Overview />}
      <Toaster />
      <ClickSpark />
    </PersonaProvider>
  );
}
