// shortcut: regex tokens, not a parser; good enough for short TSX snippets, swap for Shiki if code pages grow.
const TOKENS = /((?<!:)\/\/.*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*)|\b(import|from|export|default|function|return|const|let|if|else|new|type|interface|extends)\b/g;
const KINDS = ["comment", "string", "tag", "keyword"] as const;

/** Splits code into plain text and coloured pieces. Joined back, the pieces are the input. */
export function tokens(code: string): [text: string, kind?: (typeof KINDS)[number]][] {
  const out: [string, (typeof KINDS)[number]?][] = [];
  let last = 0;
  for (const match of code.matchAll(TOKENS)) {
    if (match.index > last) out.push([code.slice(last, match.index)]);
    out.push([match[0], KINDS[match.slice(1).findIndex(Boolean)]]);
    last = match.index + match[0].length;
  }
  if (last < code.length) out.push([code.slice(last)]);
  return out;
}
