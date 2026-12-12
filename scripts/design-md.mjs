// docs/DESIGN.md's token block (google-labs-code/design.md, spec "alpha"), written from tokens/ alone: every value is a token
// file's, none typed here. The spacing scale is the panel's rule (eemh-ronchamp docs/ui-rules.md "Spacing", no token file holds
// it). `node scripts/design-md.mjs` puts the block in place above DESIGN.md's prose; test/design-md.test.mjs checks they agree.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (name) => JSON.parse(readFileSync(path.join(root, "tokens", name), "utf8"));

// the spacing steps of eemh-ronchamp docs/ui-rules.md ("Spacing | 4 · 8 · 12 · 16 · 24 · 32")
export const SPACING = [4, 8, 12, 16, 24, 32];
// what a colour token is not: a face, a radius, a shadow
const NOT_COLOUR = new Set(["--font-sans", "--font-mono", "--radius", "--elevation-raised"]);
// each type role of ui-rules T1/T2 and the scale token it is drawn at
export const TYPE_ROLES = [
  ["label", "--size-text-11"],
  ["body-sm", "--size-text-12-5"],
  ["body-md", "--size-text-13-5"],
  ["title-box", "--size-text-15"],
  ["title-room", "--size-text-17"],
  ["figure-md", "--size-text-26"],
  ["figure-lg", "--size-text-40"],
];
export const MOTION = [
  ["state-change", "--duration-quick"],
  ["surface-enter", "--duration-enter"],
  ["reveal", "--duration-reveal"],
];

const q = (value) => JSON.stringify(String(value));
// the first family a font stack names, unquoted ("Inter" of "\"Inter\", ...")
const firstFamily = (stack) => stack.split(",")[0].trim().replace(/^"|"$/g, "");

export function frontMatter() {
  const color = read("color.json");
  const scale = read("scale.json");
  const lines = ["---", "version: alpha", "name: Ronchamp", `description: ${q("The panel's one design language: eemh-design's tokens")}`, "colors:"];
  lines.push(`  primary: ${q(color.light["--brand"])}`);
  for (const mode of ["light", "dark"]) {
    lines.push(`  ${mode}:`);
    for (const [name, value] of Object.entries(color[mode])) {
      if (!NOT_COLOUR.has(name)) lines.push(`    ${name.slice(2)}: ${q(value)}`);
    }
  }
  const sans = firstFamily(color.light["--font-sans"]);
  lines.push("typography:");
  for (const [role, token] of TYPE_ROLES) {
    lines.push(`  ${role}:`, `    fontFamily: ${q(sans)}`, `    fontSize: ${q(scale[token])}`);
  }
  lines.push("  mono:", `    fontFamily: ${q(firstFamily(color.light["--font-mono"]))}`);
  lines.push("rounded:", `  sm: ${q(scale["--radius-small"])}`, `  lg: ${q(scale["--radius-large"])}`, `  full: ${q(scale["--radius-full"])}`);
  lines.push("spacing:", ...SPACING.map((step, at) => `  s${at + 1}: ${q(`${step}px`)}`));
  lines.push("motion:");
  for (const [name, token] of MOTION) {
    lines.push(`  ${name}:`, `    duration: ${q(scale[token])}`, `    delay: "0ms"`, `    timingFunction: ${q(scale["--ease-standard"])}`);
  }
  lines.push(
    "components:",
    "  button-primary:",
    `    backgroundColor: "{colors.light.primary}"`,
    `    textColor: "{colors.light.primary-foreground}"`,
    `    rounded: "{rounded.sm}"`,
    `    height: ${q(scale["--size-control"])}`,
    "  field:",
    `    backgroundColor: "{colors.light.background}"`,
    `    rounded: "{rounded.sm}"`,
    `    height: ${q(scale["--size-field"])}`,
    "---",
  );
  return `${lines.join("\n")}\n`;
}

/// DESIGN.md as it stands: its token block and its prose.
export function split(text) {
  const end = text.indexOf("\n---\n", 4);
  if (!text.startsWith("---\n") || end < 0) return { block: "", prose: text };
  return { block: text.slice(0, end + 5), prose: text.slice(end + 5) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = path.join(root, "docs", "DESIGN.md");
  const { prose } = split(readFileSync(file, "utf8"));
  writeFileSync(file, frontMatter() + prose);
}
