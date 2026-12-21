// Text From Dad: one dad text, written exactly as he'd send it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Who set the thermostat to 74, the sun? Turn it down, put on a hoodie, and call your mother, she thinks you're mad at her. - Dad";

if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if ([...entry].length > 160) {
  throw new Error(`entry is ${[...entry].length} characters, over the 160 limit`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if ([...entry].length < 1) {
  throw new Error("entry must be at least 1 character");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${[...entry].length} characters to ${outPath}`);
