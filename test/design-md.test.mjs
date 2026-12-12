// docs/DESIGN.md agrees with tokens/: its token block is the one scripts/design-md.mjs writes from them (a token changed without
// running it is red), its sections stand in the design.md spec's order, and the sizes its prose names are the scale's.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { frontMatter, split, TYPE_ROLES } from "../scripts/design-md.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const text = readFileSync(path.join(root, "docs", "DESIGN.md"), "utf8");
const scale = JSON.parse(readFileSync(path.join(root, "tokens", "scale.json"), "utf8"));

test("the token block is the token files' own", () => {
  assert.equal(split(text).block, frontMatter());
});

test("the sections stand in the spec's order (google-labs-code/design.md docs/spec.md:198-211)", () => {
  const order = ["Overview", "Colors", "Typography", "Layout", "Elevation & Depth", "Shapes", "Motion", "Voice & Content Strategy",
    "Components", "Do's and Don'ts"];
  const found = [...text.matchAll(/^## (.+)$/gm)].map((one) => one[1]);
  assert.deepEqual(found, order);
});

test("the type table's sizes are the scale's", () => {
  const rows = [...text.matchAll(/^\| `([a-z-]+)`(?:, `([a-z-]+)`)? \| ([\d., ]+) \|/gm)];
  const said = new Map();
  for (const [, first, second, sizes] of rows) {
    const values = sizes.split(",").map((one) => one.trim());
    said.set(first, values[0]);
    if (second) said.set(second, values[1]);
  }
  assert.equal(said.size, TYPE_ROLES.length);
  for (const [role, token] of TYPE_ROLES) {
    assert.equal(`${said.get(role)}px`, scale[token], role);
  }
});
