import type { ComponentType } from "react";
import { catalog } from "./catalog";
import { Example } from "./components-pages";

const modules = import.meta.glob<{ default: ComponentType }>("./blocks/*.tsx", { eager: true });
const sources = import.meta.glob<string>("./blocks/*.tsx", { eager: true, query: "?raw", import: "default" });

const blocks = Object.keys(modules)
  .sort()
  .map((path) => ({
    Demo: modules[path].default,
    title: sources[path].match(/^\/\/ (.*)/)?.[1] ?? path,
    code: sources[path].replace(/^\/\/ .*\n/, ""),
    uses: [...sources[path].matchAll(/"@\/components\/persona\/([\w-]+)"/g)].map(([, id]) => catalog.find((entry) => entry.id === id)).filter((entry) => !!entry),
  }));

export function BlocksPage() {
  return (
    <main className="blocks">
      <h1>Blocks</h1>
      <p className="lead">Whole screens put together from the components. Install the pieces each one lists, then copy the code.</p>
      {blocks.map((block) => (
        <section key={block.title}>
          <h2>{block.title}</h2>
          <p className="blocks__uses">
            Uses{" "}
            {block.uses.map((entry, i) => (
              <span key={entry.id}>
                {i > 0 && (i === block.uses.length - 1 ? " and " : ", ")}
                <a href={`#/components/${entry.id}`}>{entry.title}</a>
              </span>
            ))}
            .
          </p>
          <Example Demo={block.Demo} code={block.code} flush />
        </section>
      ))}
    </main>
  );
}
