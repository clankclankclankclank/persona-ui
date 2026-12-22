import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Accordion } from "@/components/persona/accordion";
import { Pagination } from "@/components/persona/pagination";
import { SegmentedControl } from "@/components/persona/segmented-control";
import { Table } from "@/components/persona/table";
import { catalog, GROUPS, REGISTRY, type Entry } from "./catalog";
import { Boundary } from "./boundary";
import { CopyBlock } from "./copy-block";
import { Preview } from "./previews";
import { readApi } from "./props";

export function Sidebar({ current }: { current?: string }) {
  const active = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    active.current?.scrollIntoView({ block: "nearest" });
  }, []);
  return (
    <nav className="side" aria-label="All components">
      <ul>
        {catalog.map((entry) => (
          <li key={entry.id}>
            <a href={`#/components/${entry.id}`} ref={entry.id === current ? active : undefined} aria-current={entry.id === current ? "page" : undefined}>
              <small>{entry.number}</small> {entry.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Page({ current, aside, children }: { current?: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="page" data-aside={aside ? "" : undefined}>
      <Sidebar current={current} />
      <main>{children}</main>
      {aside}
    </div>
  );
}

/** The page's sections, with the one being read marked. */
function OnThisPage({ sections }: { sections: [id: string, title: string][] }) {
  const [here, setHere] = useState(sections[0][0]);
  useEffect(() => {
    const onScroll = () => {
      const passed = sections.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.3);
      setHere((passed.at(-1) ?? sections[0])[0]);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [sections]);
  return (
    <nav className="toc" aria-label="On this page">
      <strong>On this page</strong>
      <ul>
        {sections.map(([id, title]) => (
          <li key={id}>
            <a href={`#${location.hash.slice(1).split("#")[0]}`} aria-current={id === here || undefined} onClick={(event) => (event.preventDefault(), document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }))}>
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The demo's own imports and the JSX it returns: what using the component looks like. */
export function usage(demo: string) {
  const imports = demo.match(/^import .*"@\/components\/persona\/.*$/gm) ?? [];
  const jsx = demo.match(/return \(\n([\s\S]*?)\n\s*\);\n\}\s*$/)?.[1] ?? demo.match(/return (<[\s\S]*?);\n\}\s*$/)?.[1] ?? "";
  const indent = Math.min(...jsx.split("\n").filter(Boolean).map((line) => line.match(/^ */)![0].length));
  return [imports.join("\n"), jsx.replace(new RegExp(`^ {${indent}}`, "gm"), "")].filter(Boolean).join("\n\n");
}

export function Example({ Demo, code, flush }: { Demo: ComponentType; code: string; flush: boolean }) {
  const [view, setView] = useState("preview");
  return (
    <>
      <SegmentedControl
        aria-label="View"
        value={view}
        onValueChange={setView}
        options={[
          { value: "preview", label: "Preview" },
          { value: "code", label: "Code" },
        ]}
      />
      {view === "preview" ? (
        <div className="stage persona-slab" data-flush={flush || undefined}>
          <Boundary>
            <Demo />
          </Boundary>
        </div>
      ) : (
        <CopyBlock text={code} />
      )}
    </>
  );
}

export function IndexPage() {
  return (
    <Page>
      <h1>Components</h1>
      <p className="lead">{catalog.length} components, each with a live preview, its code and a list of props.</p>
      {GROUPS.map((group) => {
        const entries = catalog.filter((entry) => entry.group === group);
        return (
          <section key={group}>
            <h2>{group}</h2>
            <ul className="index" data-wide={entries.some((entry) => entry.wide) || undefined}>
              {entries.map((entry) => (
                <li key={entry.id}>
                  <Preview entry={entry} />
                  <a href={`#/components/${entry.id}`}>{entry.title}</a>
                  <span>{entry.about}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Page>
  );
}

const installers = { npm: "npx shadcn@latest add", pnpm: "pnpm dlx shadcn@latest add", bun: "bunx --bun shadcn@latest add" };

export function Install({ id }: { id: string }) {
  const [tool, setTool] = useState<string>("npm");
  return (
    <>
      <SegmentedControl aria-label="Package manager" value={tool} onValueChange={setTool} options={Object.keys(installers).map((value) => ({ value, label: value }))} />
      <CopyBlock label="Install command" text={`${installers[tool as keyof typeof installers]} ${REGISTRY}/persona-${id}.json`} />
    </>
  );
}

export function ComponentPage({ entry }: { entry: Entry }) {
  const [how, setHow] = useState("cli");
  const flush = entry.wide;
  const api = entry.files.filter((file) => file.name.endsWith(".tsx")).flatMap((file) => readApi(file.source));
  const sections = useMemo(
    () =>
      [
        ["preview", "Preview"],
        ["installation", "Installation"],
        ["usage", "Usage"],
        ...entry.examples.map((example, i) => [`example-${i}`, example.title]),
        ["api", "API reference"],
      ] as [string, string][],
    [entry],
  );
  const pages = entry.needs.filter((id) => id !== "persona-base").map((id) => catalog.find((other) => `persona-${other.id}` === id)!);

  return (
    <Page current={entry.id} aside={<OnThisPage sections={sections} />}>
      <div className="title" id="preview">
        <h1>
          <small>{entry.number}</small>
          {entry.title}
        </h1>
        <Pagination
          className="title__pages"
          page={Number(entry.number)}
          count={catalog.length}
          onPageChange={(page) => {
            location.hash = `/components/${catalog[page - 1].id}`;
          }}
        />
      </div>
      <p className="lead">{entry.about}</p>
      <Example Demo={entry.Demo} code={entry.code} flush={flush} />

      <h2 id="installation">Installation</h2>
      <SegmentedControl
        aria-label="How to install"
        value={how}
        onValueChange={setHow}
        options={[
          { value: "cli", label: "CLI" },
          { value: "manual", label: "Manual" },
        ]}
      />
      {how === "cli" ? (
        <Install id={entry.id} />
      ) : (
        <ol className="steps">
          {entry.packages.length > 0 && (
            <li>
              Install the fonts it uses.
              <CopyBlock label="Install packages" text={`npm install ${entry.packages.join(" ")}`} />
            </li>
          )}
          {pages.length > 0 && (
            <li>
              Add what it builds on first:{" "}
              {pages.map((page, i) => (
                <span key={page.id}>
                  {i > 0 && ", "}
                  <a href={`#/components/${page.id}`}>{page.title}</a>
                </span>
              ))}
              .
            </li>
          )}
          <li>
            Copy these files into <code>components/persona</code>, along with the shared files from the <a href="#/docs">docs</a>.
            <Accordion items={entry.files.map((file) => ({ title: <code>{file.name}</code>, content: <CopyBlock label={file.name} text={file.source} code={!file.name.endsWith(".css")} /> }))} />
          </li>
        </ol>
      )}

      <h2 id="usage">Usage</h2>
      <CopyBlock label="Usage" text={usage(entry.code)} />

      {entry.examples.length > 0 && <h2>Examples</h2>}
      {entry.examples.map((example, i) => (
        <section key={example.title}>
          <h3 id={`example-${i}`}>{example.title}</h3>
          <Example Demo={example.Demo} code={example.code} flush={flush} />
        </section>
      ))}

      <h2 id="api">API reference</h2>
      {api.map((part) => (
        <section key={part.name}>
          {api.length > 1 && <h3>{part.name}</h3>}
          {part.props.length > 0 && (
            <Table
              caption={`${part.name} fields`}
              columns={[
                { key: "name", label: "Name" },
                { key: "type", label: "Type" },
                { key: "fallback", label: "Default" },
                { key: "about", label: "Description" },
              ]}
              rows={part.props.map((prop) => ({
                name: prop.name,
                type: <code>{prop.type}</code>,
                fallback: prop.required ? "Required" : prop.fallback ? <code>{prop.fallback}</code> : "",
                about: prop.about ?? "",
              }))}
            />
          )}
          {part.also && (
            <p>
              Also takes everything in <code>{part.also}</code>.
            </p>
          )}
        </section>
      ))}
    </Page>
  );
}
