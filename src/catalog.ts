import type { ComponentType } from "react";
import registry from "../registry.json";

const demos = import.meta.glob<{ default: ComponentType }>("./demos/*.tsx", { eager: true });
const demoSources = import.meta.glob<string>("./demos/*.tsx", { eager: true, query: "?raw", import: "default" });
const examples = import.meta.glob<{ default: ComponentType }>("./examples/*/*.tsx", { eager: true });
const exampleSources = import.meta.glob<string>("./examples/*/*.tsx", { eager: true, query: "?raw", import: "default" });
const sources = import.meta.glob<string>("../registry/persona/*", { eager: true, query: "?raw", import: "default" });

export const REGISTRY = `${registry.homepage}r`;
export const GROUPS = ["Showpieces", "Inputs", "Display", "Overlay", "Navigation", "Data"];

export const catalog = registry.items
  .filter((item) => "categories" in item)
  .map((item) => {
    const id = item.name.replace("persona-", "");
    return {
      id,
      number: "",
      title: item.title,
      about: item.description,
      group: GROUPS.find((group) => group.toLowerCase() === item.categories?.[0])!,
      Demo: demos[`./demos/${id}.tsx`].default,
      code: demoSources[`./demos/${id}.tsx`],
      files: item.files.map((file) => ({ name: file.path.split("/").pop()!, source: sources[`../${file.path}`] })),
      needs: (item.registryDependencies ?? []).map((url) => url.split("/").pop()!.replace(/\.json$/, "")),
      packages: item.dependencies ?? [],
      examples: Object.keys(examples)
        .filter((path) => path.startsWith(`./examples/${id}/`))
        .sort()
        .map((path) => ({ Demo: examples[path].default, code: exampleSources[path].replace(/^\/\/ .*\n/, ""), title: exampleSources[path].match(/^\/\/ (.*)/)?.[1] ?? path })),
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title))
  .map((entry, i) => ({ ...entry, number: String(i + 1).padStart(2, "0") }));

/** Files every component shares, for installing by hand. */
export const baseFiles = registry.items
  .find((item) => item.name === "persona-base")!
  .files.map((file) => ({ name: file.path.split("/").pop()!, source: sources[`../${file.path}`] }));
export const basePackages = registry.items.find((item) => item.name === "persona-base")!.dependencies ?? [];

export type Entry = (typeof catalog)[number];
