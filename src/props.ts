export interface Prop {
  name: string;
  type: string;
  required: boolean;
  fallback?: string;
  about?: string;
}

export interface Api {
  name: string;
  /** Built-in types it also accepts the props of. */
  also?: string;
  props: Prop[];
}

/** Reads the exported interfaces out of a component's source, so the docs can't drift from the code. */
export function readApi(source: string): Api[] {
  const found = [...source.matchAll(/^(export )?interface (\w+)(?: extends ([^{]+?))? \{(\}|[\s\S]*?\n\})/gm)].map(([, exported, name, parents = "", body]) => ({
    exported: !!exported,
    name,
    parents,
    props: readProps(body, defaults(source, name)),
  }));
  return found
    .filter((entry) => entry.exported)
    .map(({ name, parents, props }) => {
      const local = found.filter((other) => parents.split(/,\s*/).includes(other.name));
      const also = parents
        .split(/,\s*(?![^<]*>)/)
        .filter((parent) => parent && !local.some((entry) => entry.name === parent))
        .join(", ");
      return { name, also: also || undefined, props: [...props, ...local.flatMap((entry) => entry.props)] };
    });
}

function readProps(body: string, fallbacks: Map<string, string>): Prop[] {
  return [...body.matchAll(/(?:^  \/\*\* (.+?) \*\/\n)?^  (?:"([^"]+)"|(\w+))(\??): (.+);$/gm)].map(([, about, quoted, plain, optional, type]) => {
    const name = quoted ?? plain;
    return { name, type: type.replace(/\/\*\*.*?\*\/ /g, ""), required: !optional, fallback: fallbacks.get(name), about };
  });
}

function defaults(source: string, name: string) {
  const signature = source.match(new RegExp(`\\(\\{([^)]*?)\\}: ${name}\\b`))?.[1] ?? "";
  return new Map([...signature.matchAll(/(?:"([^"]+)": )?(\w+) = ("[^"]*"|[^,\s]+)/g)].map(([, quoted, plain, value]) => [quoted ?? plain, value]));
}
