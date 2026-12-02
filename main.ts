// SPDX-License-Identifier: MIT
// One-Star Reviews of Planet Earth — entry program for make.fun.
// Writes one plain-text line (1-159 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: charged rent to live on a rock spinning through space, and the landlord won't fix the climate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = ENTRY.trim();
if (text.length < 1 || text.length > 159) {
  throw new Error(`entry length ${text.length} is outside the gate of 1-159 characters`);
}
if (text.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line (no newline characters)");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
