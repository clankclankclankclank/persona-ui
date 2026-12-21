import assert from "node:assert/strict";
import { test } from "node:test";
import { nextIndex } from "../registry/persona/menu.ts";
import { cutLetters } from "../registry/persona/ransom.ts";
import { starClip, starPoints } from "../registry/persona/star.ts";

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
