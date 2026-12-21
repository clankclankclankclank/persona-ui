import type { ComponentType } from "react";
import registry from "../registry.json";

const demos = import.meta.glob<{ default: ComponentType }>("./demos/*.tsx", { eager: true });
const demoSources = import.meta.glob<string>("./demos/*.tsx", { eager: true, query: "?raw", import: "default" });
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
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title))
  .map((entry, i) => ({ ...entry, number: String(i + 1).padStart(2, "0") }));

export type Entry = (typeof catalog)[number];
