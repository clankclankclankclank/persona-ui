import {PersonaProvider} from "@/components/persona/sound";
import "./app.css";
import { useEffect, useLayoutEffect, useState } from "react";
import { Glyph } from "@/components/persona/glyphs";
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
import { followLinks, pages } from "./route";
import { Search } from "./search";

const themes = ["red", "blue", "yellow"];

function readTheme() {
  if (import.meta.env.SSR) return "red";
  const saved = localStorage.getItem("persona-theme") ?? "";
  return themes.includes(saved) ? saved : "red";
}

export function App({ path: start }: { path: string }) {
  const [path, setPath] = useState(start);
  const [, section, id] = path.split("/");
  const [sound,toggleSound]=useState(false);
  const [theme, setTheme] = useState(readTheme);
  const entry = section === "components" ? catalog.find((item) => item.id === id) : undefined;

  useEffect(() => {
    const onMove = () => {
      setPath(location.pathname);
      if (!location.hash) scrollTo(0, 0);
    };
    addEventListener("popstate", onMove);
    document.addEventListener("click", followLinks);
    return () => {
      removeEventListener("popstate", onMove);
      document.removeEventListener("click", followLinks);
    };
  }, []);

  useEffect(() => {
    document.title = (pages.find((page) => page.path === path.replace(/(.)\/$/, "$1")) ?? pages[0]).title;
  }, [path]);

  useLayoutEffect(() => {
    document.documentElement.dataset.personaTheme = theme;
  }, [theme]);

  return (
    <PersonaProvider sound={sound}>
      <header className="bar">
        <a href="/" className="bar__logo">
          <RansomText seed={23}>Persona UI</RansomText>
        </a>
        <nav aria-label="Site">
          <a href="/" aria-current={!section ? "page" : undefined}>
            Overview
          </a>
          <a href="/components" aria-current={section === "components" ? "page" : undefined}>
            Components
          </a>
          <a href="/blocks" aria-current={section === "blocks" ? "page" : undefined}>
            Blocks
          </a>
          <a href="/docs" aria-current={section === "docs" ? "page" : undefined}>
            Docs
          </a>
        </nav>
        <button className="bar-sound" type="button" aria-pressed={sound} onClick={()=>toggleSound(!sound)}>Sound {sound?"on":"off"}</button>
        <Search />
        <a className="bar__star" href="https://github.com/clankclankclankclank/persona-ui" target="_blank" rel="noreferrer" aria-label="Star Persona UI on GitHub">
          <svg viewBox="0 0 16 16" width="1em" height="1em" fill="currentColor" aria-hidden="true">
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
          </svg>
          Star
          <Glyph name="star" />
        </a>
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
