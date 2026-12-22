import { useEffect, useRef, useState } from "react";
import { catalog } from "./catalog";
import { go } from "./route";

export function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = catalog.filter((entry) => words.every((word) => `${entry.title} ${entry.group} ${entry.about}`.toLowerCase().includes(word)));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  function open(id: string) {
    go(`/components/${id}`);
    dialog.current?.close();
  }

  return (
    <>
      <button type="button" className="search-open" onClick={() => dialog.current?.showModal()}>
        Search <kbd>⌘K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="search"
        aria-label="Search components"
        onClose={() => setQuery("")}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (hits[0]) open(hits[0].id);
          }}
        >
          <input type="search" aria-label="Search components" placeholder="Search components" value={query} onChange={(event) => setQuery(event.target.value)} />
        </form>
        <ul>
          {hits.map((entry) => (
            <li key={entry.id}>
              <button type="button" onClick={() => open(entry.id)}>
                {entry.title} <small>{entry.group}</small>
              </button>
            </li>
          ))}
        </ul>
        {hits.length === 0 && <p>Nothing matches. Try a shorter word.</p>}
      </dialog>
    </>
  );
}
