import { Page, Install } from "./components-pages";
import { CopyBlock } from "./copy-block";

export function DocsPage() {
  return (
    <Page>
      <h1>Docs</h1>
      <p className="lead">Persona UI isn't a package. The shadcn CLI copies the source into your project, and from then on it's yours to change.</p>

      <h2>Install</h2>
      <p>You need React 19 and a project set up for shadcn. If yours isn't, run this first:</p>
      <CopyBlock label="Setup command" text="npx shadcn@latest init" />
      <p>Then add everything, or copy a single command from any component's page.</p>
      <Install id="all" />
      <p>
        Files land in <code>components/persona</code>. Fonts come from Fontsource and are added to your dependencies.
      </p>

      <h2>Use one</h2>
      <CopyBlock
        text={`import { Button } from "@/components/persona/button";

export function Door() {
  return <Button onClick={open}>Break in</Button>;
}`}
      />

      <h2>Themes</h2>
      <p>Red is the default. Set another on any element, and everything inside follows.</p>
      <CopyBlock text={`<html data-persona-theme="blue">`} />
      <p>
        To make your own, add a block to <code>persona.css</code>:
      </p>
      <CopyBlock
        label="Custom theme"
        text={`[data-persona-theme="green"] {
  --persona-main: #00875a;
  --persona-deep: #00452e;
  --persona-ink: #000;
  --persona-paper: #fff;
  --persona-on-main: #fff;
  --persona-main-text: #00754e;
}`}
      />

      <h2>Motion</h2>
      <p>Animation switches off for anyone who asks their system for reduced motion. Every component still works.</p>
    </Page>
  );
}
