// One-Line Placard — Office Artifacts contest entry.
//
// Writes a single museum placard line (<= 180 characters) for an ordinary
// office object recast as an ancient artifact, to /output/entry.txt.
//
// The program is fully deterministic and self-contained: no network, no
// environment secrets, no randomness. The placard is composed from labelled
// catalogue parts (object, date, material, rite, provenance, donor) and then
// validated against the gate (1-180 UTF-8 characters, not only whitespace)
// before it is written.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 180;
const OUT_PATH = "/output/entry.txt";

// Catalogue parts for the chosen object: the office stapler.
const object = "Stapler";
const date = "c. 1997";
const material = "Steel and resentment";
const rite =
  "binding tool of the Rite of Unfinished Business; it joined two sheets forever and asked neither";
const donor = "Gift of an anonymous manager";

function composePlacard(): string {
  // Deadpan curator voice: catalogue line, then the conceit, then provenance.
  // If the full line ever exceeds the gate, the donor clause is dropped
  // rather than the joke being cut mid-sentence.
  const full = `${object}, ${date}. ${material}. ${capitalize(rite)}. ${donor}.`;
  if ([...full].length <= MAX_CHARS) return full;
  return `${object}, ${date}. ${material}. ${capitalize(rite)}.`;
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`placard is ${chars} characters; gate requires 1-${MAX_CHARS}`);
  }
  if (!text.trim()) {
    throw new Error("placard is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("placard must be a single line");
  }
}

const placard = composePlacard();
validate(placard);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, placard, "utf8");

console.log(`Wrote ${[...placard].length} characters to ${OUT_PATH}:`);
console.log(placard);
