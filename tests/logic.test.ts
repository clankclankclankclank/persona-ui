import assert from "node:assert/strict";
import { test } from "node:test";
import { readdirSync, readFileSync } from "node:fs";
import { niceMax } from "../registry/persona/chart.ts";
import { nextIndex } from "../registry/persona/keys.ts";
import { pageWindow } from "../registry/persona/pages.ts";
import { cutLetters } from "../registry/persona/ransom.ts";
import { starClip, starPoints } from "../registry/persona/star.ts";
import { elbow, findRoute, tracePath } from "../registry/persona/route.ts";
import { tokens } from "../src/highlight.ts";
import { readApi } from "../src/props.ts";

test("ransom letters are stable, keep the text, and never repeat a tone or face", () => {
  const words = cutLetters("  steal the 👨‍👩‍👧 show ", 7);
  assert.deepEqual(words, cutLetters("steal the 👨‍👩‍👧 show", 7));
  assert.equal(words.map((w) => w.map((s) => s.char).join("")).join(" ").toLowerCase(), "steal the 👨‍👩‍👧 show");
  const all = words.flat();
  for (let i = 1; i < all.length; i++) {
    assert.notEqual(all[i].tone, all[i - 1].tone);
    assert.notEqual(all[i].face, all[i - 1].face);
  }
  assert.deepEqual(cutLetters("   "), []);
});

test("typing more text does not re-cut earlier letters", () => {
  assert.deepEqual(cutLetters("steal", 3)[0].slice(0, 3), cutLetters("ste", 3)[0]);
});

test("menu keys wrap at both ends", () => {
  assert.equal(nextIndex("ArrowDown", 2, 3), 0);
  assert.equal(nextIndex("ArrowUp", 0, 3), 2);
  assert.equal(nextIndex("Home", 2, 3), 0);
  assert.equal(nextIndex("End", 0, 3), 2);
  assert.equal(nextIndex("a", 1, 3), undefined);
  assert.equal(nextIndex("ArrowDown", 0, 0), undefined);
  assert.equal(nextIndex("ArrowDown", 0, 3, "horizontal"), undefined);
  assert.equal(nextIndex("ArrowRight", 2, 3, "horizontal"), 0);
});

test("star has a tip and a valley per stat and clamps out-of-range values", () => {
  assert.equal(starPoints([5, 5, 5, 5, 5], 5).length, 10);
  assert.deepEqual(starPoints([99, 5, 5], 5), starPoints([5, 5, 5], 5));
  assert.deepEqual(starPoints([-1, 5, 5], 5), starPoints([0, 5, 5], 5));
  const [top] = starPoints([5, 1, 1], 5);
  assert.equal(top[0], 50);
  assert.ok(top[1] < 50);
  assert.doesNotMatch(starClip([0, 0, 0], 5), /NaN/);
});

test("pagination always shows the first, last and current page once", () => {
  assert.deepEqual(pageWindow(1, 3), [1, 2, 3]);
  assert.deepEqual(pageWindow(1, 12), [1, 2, 3, 4, null, 12]);
  assert.deepEqual(pageWindow(6, 12), [1, null, 5, 6, 7, null, 12]);
  assert.deepEqual(pageWindow(12, 12), [1, null, 9, 10, 11, 12]);
  for (let count = 1; count < 15; count++) {
    for (let page = 1; page <= count; page++) {
      const shown = pageWindow(page, count).filter((n) => n !== null);
      assert.ok(shown.includes(1) && shown.includes(page) && shown.includes(count), `${page}/${count}`);
      assert.equal(new Set(shown).size, shown.length, `${page}/${count}`);
    }
  }
});

test("chart scale rounds up and survives empty data", () => {
  assert.equal(niceMax([430]), 500);
  assert.equal(niceMax([14, 2]), 20);
  assert.equal(niceMax([100]), 100);
  assert.equal(niceMax([0.3]), 0.5);
  assert.equal(niceMax([]), 1);
});

test("docs read props, defaults and inherited fields from the source", () => {
  const read = (file: string) => readApi(readFileSync(new URL(`../registry/persona/${file}`, import.meta.url), "utf8"));
  const [slider] = read("slider.tsx");
  assert.deepEqual(slider.props.find((p) => p.name === "max"), { name: "max", type: "number", required: false, fallback: "100", about: "Biggest value." });
  assert.equal(slider.props.find((p) => p.name === "unit")?.about, 'Shown after the number, like "%".');
  const input = read("input.tsx").find((part) => part.name === "InputProps")!;
  assert.deepEqual(input.props.map((p) => p.name), ["label", "hint", "error"]);
  assert.equal(input.also, "InputHTMLAttributes<HTMLInputElement>");
});

test("highlight keeps every character and finds each kind", () => {
  const code = 'import { A } from "./a"; // note\n<A tone=\'ink\' />';
  const parts = tokens(code);
  assert.equal(parts.map(([text]) => text).join(""), code);
  assert.deepEqual(
    parts.filter(([, kind]) => kind).map(([text, kind]) => `${kind}:${text}`),
    ["keyword:import", "keyword:from", 'string:"./a"', "comment:// note", "tag:<A", "string:'ink'"],
  );
});

test("routes take the fewest stops, change lines, and bend the same both ways", () => {
  const lines = [["a", "b", "c"], ["c", "d"], ["x"]];
  assert.deepEqual(findRoute(lines, "a", "d"), ["a", "b", "c", "d"]);
  assert.deepEqual(findRoute(lines, "d", "a"), ["d", "c", "b", "a"]);
  assert.deepEqual(findRoute(lines, "a", "a"), ["a"]);
  assert.deepEqual(findRoute(lines, "a", "x"), []);
  assert.deepEqual(elbow({ id: "a", x: 0, y: 0 }, { id: "b", x: 10, y: 4 }), [[0, 0], [4, 4], [10, 4]]);
  const stops = new Map(["a", "b"].map((id, i) => [id, { id, x: i * 10, y: i * 4 }]));
  const there = tracePath(stops, [["a", "b"]], ["a", "b"]);
  const back = tracePath(stops, [["a", "b"]], ["b", "a"]);
  assert.equal(back, `M${there.slice(1).split("L").reverse().join("L")}`);
});

test("copied components import only react, each other and fonts", () => {
  const dir = new URL("../registry/persona/", import.meta.url);
  for (const file of readdirSync(dir).filter((name) => /\.(tsx?)$/.test(name))) {
    const source = readFileSync(new URL(file, dir), "utf8");
    for (const [, from] of source.matchAll(/(?:from|import)\s+"([^"]+)"/g)) {
      assert.match(from, /^(react|react-dom|\.\/[\w.-]+|@fontsource[\w/@.-]*)$/, `${file} imports ${from}`);
    }
  }
});
