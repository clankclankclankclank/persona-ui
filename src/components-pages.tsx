import { useEffect, useRef, useState, type ReactNode } from "react";
import { Accordion } from "@/components/persona/accordion";
import { Pagination } from "@/components/persona/pagination";
import { SegmentedControl } from "@/components/persona/segmented-control";
import { Table } from "@/components/persona/table";
import { catalog, GROUPS, REGISTRY, type Entry } from "./catalog";
import { Boundary } from "./boundary";
import { CopyBlock } from "./copy-block";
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

export function Page({ current, children }: { current?: string; children: ReactNode }) {
  return (
    <div className="page">
      <Sidebar current={current} />
      <main>{children}</main>
    </div>
  );
}

export function IndexPage() {
  return (
    <Page>
      <h1>Components</h1>
      <p className="lead">{catalog.length} components, each with a live preview, its code and a list of props.</p>
      {GROUPS.map((group) => (
        <section key={group}>
          <h2>{group}</h2>
          <ul className="index">
            {catalog
              .filter((entry) => entry.group === group)
              .map((entry) => (
                <li key={entry.id}>
                  <a href={`#/components/${entry.id}`}>
                    <small>{entry.number}</small>
                    <strong>{entry.title}</strong>
                    <span>{entry.about}</span>
                  </a>
                </li>
              ))}
          </ul>
        </section>
      ))}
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
  const [view, setView] = useState("preview");
  const { Demo } = entry;
  const api = entry.files.filter((file) => file.name.endsWith(".tsx")).flatMap((file) => readApi(file.source));
  return (
    <Page current={entry.id}>
      <div className="title">
        <h1>{entry.title}</h1>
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
        <div className="stage persona-slab" data-flush={entry.group === "Showpieces" || undefined}>
          <Boundary>
            <Demo />
          </Boundary>
        </div>
      ) : (
        <CopyBlock text={entry.code} />
      )}

      <h2>Install</h2>
      <Install id={entry.id} />

      {api.length > 0 && <h2>Props</h2>}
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
                { key: "about", label: "Notes" },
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

      <h2>Source</h2>
      <Accordion items={entry.files.map((file) => ({ title: file.name, content: <CopyBlock label={file.name} text={file.source} /> }))} />
    </Page>
  );
}
